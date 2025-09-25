import OytelClient, { OytelError } from '../src/index';

// Mock fetch for testing
global.fetch = jest.fn();

describe('OytelClient', () => {
  let client: OytelClient;

  beforeEach(() => {
    client = new OytelClient({
      apiKey: 'sk_sandbox_test123456789',
      baseUrl: 'https://api.test.oytel.co.uk'
    });
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('should create client with sandbox key', () => {
      const sandboxClient = new OytelClient({
        apiKey: 'sk_sandbox_test123'
      });
      expect(sandboxClient.getEnvironment()).toBe('sandbox');
    });

    it('should create client with production key', () => {
      const prodClient = new OytelClient({
        apiKey: 'sk_live_test123'
      });
      expect(prodClient.getEnvironment()).toBe('production');
    });

    it('should throw error for invalid API key', () => {
      expect(() => {
        new OytelClient({ apiKey: 'invalid_key' });
      }).toThrow(OytelError);
    });
  });

  describe('validateApiKey', () => {
    it('should validate sandbox keys', () => {
      expect(OytelClient.validateApiKey('sk_sandbox_test123')).toBe(true);
    });

    it('should validate production keys', () => {
      expect(OytelClient.validateApiKey('sk_live_test123')).toBe(true);
    });

    it('should reject invalid keys', () => {
      expect(OytelClient.validateApiKey('invalid_key')).toBe(false);
    });
  });

  describe('getPlans', () => {
    it('should fetch plans successfully', async () => {
      const mockResponse = {
        plans: [
          {
            id: 'eu-roam-50',
            name: 'Europe Roaming 50GB',
            description: 'High-speed data across Europe',
            coverage: 'Europe',
            data_allowance: '50GB',
            validity_days: 30,
            pricing: {
              base_price: 25.00,
              membership_discounts: {
                standard: 22.50,
                premium: 21.25,
                student: 20.00
              }
            },
            features: ['High-speed 5G', 'Hotspot enabled'],
            popular: true,
            available: true,
            environment: 'sandbox'
          }
        ],
        meta: {
          total: 1,
          environment: 'sandbox',
          timestamp: '2023-01-01T00:00:00Z'
        }
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await client.getPlans();
      
      expect(fetch).toHaveBeenCalledWith(
        'https://api.test.oytel.co.uk/api/v1/plans',
        expect.objectContaining({
          headers: expect.objectContaining({
            'X-API-Key': 'sk_sandbox_test123456789',
            'Content-Type': 'application/json',
          }),
        })
      );
      
      expect(result).toEqual(mockResponse);
    });

    it('should handle API errors', async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 401,
        json: async () => ({ error: 'Unauthorized', code: 'INVALID_API_KEY' }),
      });

      await expect(client.getPlans()).rejects.toThrow(OytelError);
    });
  });

  describe('provisionESIM', () => {
    it('should provision eSIM successfully', async () => {
      const mockResponse = {
        success: true,
        order_id: 'order_123',
        esim: {
          esim_id: 'esim_456',
          iccid: '89441000400115797633',
          qr_code_url: 'data:image/svg+xml;base64,test',
          activation_code: 'LPA:1$test.com$test',
          status: 'active',
          expires_at: '2024-01-01T00:00:00Z',
          plan: {
            id: 'eu-roam-50',
            name: 'Europe Roaming 50GB',
            data_allowance: '50GB',
            validity_days: 30
          },
          network_info: {
            operators: ['Vodafone', 'Orange'],
            supported_countries: ['GB', 'FR', 'DE']
          },
          activation_instructions: {
            ios: ['Go to Settings', 'Tap Cellular', 'Add eSIM'],
            android: ['Go to Settings', 'Tap Network', 'Add eSIM']
          }
        },
        billing: {
          cost_usd: 0,
          environment: 'sandbox',
          remaining_balance: 100
        },
        meta: {
          timestamp: '2023-01-01T00:00:00Z',
          environment: 'sandbox'
        }
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 201,
        json: async () => mockResponse,
      });

      const result = await client.provisionESIM({
        plan_id: 'eu-roam-50',
        customer_email: 'test@example.com',
        customer_name: 'Test User'
      });

      expect(result).toEqual(mockResponse);
    });
  });

  describe('getESIMStatus', () => {
    it('should get eSIM status successfully', async () => {
      const mockResponse = {
        success: true,
        esim: {
          esim_id: 'esim_456',
          iccid: '89441000400115797633',
          status: 'active',
          plan: {
            id: 'eu-roam-50',
            name: 'Europe Roaming 50GB',
            data_allowance: '50GB',
            validity_days: 30
          },
          activation: {
            activated: true,
            activated_at: '2023-01-01T00:00:00Z',
            expires_at: '2024-01-01T00:00:00Z'
          },
          usage: {
            total_mb: 51200,
            used_mb: 10240,
            remaining_mb: 40960,
            usage_percentage: 20
          },
          connection: {
            status: 'active',
            last_connected: '2023-01-01T12:00:00Z',
            current_network: {
              operator: 'Vodafone',
              country_code: 'GB',
              country_name: 'United Kingdom',
              signal_strength: 4
            }
          }
        },
        meta: {
          environment: 'sandbox',
          timestamp: '2023-01-01T00:00:00Z',
          order_id: 'order_123',
          created_at: '2023-01-01T00:00:00Z'
        }
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await client.getESIMStatus('esim_456');
      expect(result).toEqual(mockResponse);
    });
  });
});
