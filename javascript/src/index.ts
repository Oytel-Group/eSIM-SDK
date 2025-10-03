// Using native fetch API (Node.js 18+ and all modern browsers)

// Types based on OpenAPI specification
export interface OytelConfig {
  apiKey: string;
  baseUrl?: string;
  environment?: 'sandbox' | 'production';
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  coverage: string;
  data_allowance: string;
  validity_days: number;
  pricing: {
    base_price: number;
    membership_discounts: {
      standard: number;
      premium: number;
      student: number;
    };
  };
  features: string[];
  popular: boolean;
  available: boolean;
  environment: string;
}

export interface PlansResponse {
  plans: Plan[];
  meta: {
    total: number;
    environment: string;
    timestamp: string;
  };
}

export interface ProvisionRequest {
  plan_id: string;
  customer_email: string;
  customer_name: string;
  reference_id?: string;
  webhook_url?: string;
}

export interface ESIMInfo {
  esim_id: string;
  iccid: string;
  qr_code_url: string;
  activation_code: string;
  status: string;
  expires_at: string;
  plan: {
    id: string;
    name: string;
    data_allowance: string;
    validity_days: number;
  };
  network_info: {
    operators: string[];
    supported_countries: string[];
  };
  activation_instructions: {
    ios: string[];
    android: string[];
  };
}

export interface ProvisionResponse {
  success: boolean;
  order_id: string;
  esim: ESIMInfo;
  billing: {
    cost_usd: number;
    environment: string;
    remaining_balance: number;
  };
  meta: {
    reference_id?: string;
    timestamp: string;
    environment: string;
    note?: string;
  };
}

export interface ESIMStatus {
  esim_id: string;
  iccid: string;
  status: string;
  plan: {
    id: string;
    name: string;
    data_allowance: string;
    validity_days: number;
  };
  activation: {
    activated: boolean;
    activated_at?: string;
    expires_at: string;
  };
  usage?: {
    total_mb: number;
    used_mb: number;
    remaining_mb: number;
    usage_percentage: number;
  };
  connection?: {
    status: string;
    last_connected?: string;
    current_network?: {
      operator: string;
      country_code: string;
      country_name: string;
      signal_strength: number;
    };
  };
  analytics?: {
    daily_usage: Array<{
      date: string;
      data_used_mb: number;
      sessions: number;
    }>;
    total_sessions: number;
    average_daily_usage_mb: number;
  };
}

export interface StatusResponse {
  success: boolean;
  esim: ESIMStatus;
  meta: {
    environment: string;
    timestamp: string;
    order_id: string;
    created_at: string;
  };
}

export class OytelError extends Error {
  public status: number;
  public code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'OytelError';
    this.status = status;
    this.code = code;
  }
}

export class OytelClient {
  private apiKey: string;
  private baseUrl: string;
  private environment: 'sandbox' | 'production';

  constructor(config: OytelConfig) {
    this.apiKey = config.apiKey;
    // Use B2B wholesale platform by default
    this.baseUrl = config.baseUrl || 'https://oytel.online';
    
    // Auto-detect environment from API key
    if (config.environment) {
      this.environment = config.environment;
    } else if (config.apiKey.startsWith('sk_sandbox_')) {
      this.environment = 'sandbox';
    } else if (config.apiKey.startsWith('sk_live_')) {
      this.environment = 'production';
    } else {
      throw new OytelError('Invalid API key format', 400, 'INVALID_API_KEY');
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}/api/v1${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': this.apiKey,
        'User-Agent': '@oytel/esim-sdk/1.0.0',
        'Accept': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      let errorMessage = `HTTP ${response.status}`;
      let errorCode = 'HTTP_ERROR';
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorMessage;
        errorCode = errorData.code || errorCode;
      } catch {
        // If we can't parse the error, use the status text
        errorMessage = response.statusText || errorMessage;
      }
      
      throw new OytelError(errorMessage, response.status, errorCode);
    }

    return response.json();
  }

  /**
   * Get all available wholesale packages (filtered by access control)
   */
  async getPackages(): Promise<any> {
    return this.request<any>('/b2b/packages');
  }

  /**
   * Get all available eSIM plans (alias for getPackages)
   */
  async getPlans(): Promise<PlansResponse> {
    return this.request<PlansResponse>('/plans');
  }

  /**
   * Provision a new eSIM
   */
  async provisionESIM(request: ProvisionRequest): Promise<ProvisionResponse> {
    return this.request<ProvisionResponse>('/esim/provision', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  /**
   * Get eSIM status and usage information
   */
  async getESIMStatus(esimId: string): Promise<StatusResponse> {
    return this.request<StatusResponse>(`/esim/${esimId}/status`);
  }

  /**
   * Get current environment (sandbox or production)
   */
  getEnvironment(): 'sandbox' | 'production' {
    return this.environment;
  }

  /**
   * Check if API key is valid format
   */
  static validateApiKey(apiKey: string): boolean {
    return apiKey.startsWith('sk_sandbox_') || apiKey.startsWith('sk_live_');
  }

  /**
   * Get OpenAPI specification from the server
   */
  async getOpenAPISpec(): Promise<string> {
    const response = await fetch(`${this.baseUrl}/openapi.yaml`);
    if (!response.ok) {
      throw new OytelError('Failed to fetch OpenAPI spec', response.status);
    }
    return response.text();
  }

  /**
   * Get wallet balance
   */
  async getWalletBalance(): Promise<{
    balance: number;
    currency: string;
    formatted: string;
  }> {
    return this.request<any>('/b2b/wallet/balance');
  }

  /**
   * List my orders
   */
  async listOrders(params?: { limit?: number; offset?: number }): Promise<any> {
    const query = new URLSearchParams();
    if (params?.limit) query.append('limit', params.limit.toString());
    if (params?.offset) query.append('offset', params.offset.toString());
    const queryString = query.toString();
    return this.request<any>(`/b2b/orders${queryString ? '?' + queryString : ''}`);
  }

  /**
   * Get package details
   */
  async getPackage(packageId: string): Promise<any> {
    return this.request<any>(`/b2b/packages/${packageId}`);
  }

  /**
   * Provision eSIM via B2B platform
   */
  async provisionB2BESIM(packageId: string, customerEmail: string, customerName: string): Promise<any> {
    return this.request<any>('/b2b/provision', {
      method: 'POST',
      body: JSON.stringify({
        package_id: packageId,
        customer_email: customerEmail,
        customer_name: customerName
      }),
    });
  }

  /**
   * Get developer account information (requires valid API key)
   */
  async getDeveloperInfo(): Promise<{
    id: string;
    email: string;
    status: string;
    environment: string;
    balance: {
      sandbox: number;
      production: number;
    };
  }> {
    // This would call a developer info endpoint
    // For now, return mock data based on environment
    return {
      id: 'dev_' + this.apiKey.slice(-8),
      email: 'developer@example.com',
      status: 'approved',
      environment: this.environment,
      balance: {
        sandbox: 100.00,
        production: this.environment === 'production' ? 250.00 : 0
      }
    };
  }
}

// Default export
export default OytelClient;
