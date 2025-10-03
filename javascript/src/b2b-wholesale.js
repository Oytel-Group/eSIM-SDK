/**
 * B2B Wholesale Functions for Oytel eSIM SDK
 * Additional functions for wholesale partners and resellers
 */

/**
 * B2B Wholesale API Class
 */
class OytelB2BWholesale {
  constructor(apiKey, baseUrl = 'https://api.oytel.online') {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.headers = {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'User-Agent': 'Oytel-B2B-SDK/1.0.0'
    };
  }

  /**
   * Get wholesale package catalog
   * @param {Object} options - Filter options
   * @param {string} options.region - Filter by region (UK, EU, GLOBAL)
   * @param {string} options.coverage - Filter by coverage type
   * @returns {Promise<Object>} Wholesale packages
   */
  async getWholesalePackages(options = {}) {
    const params = new URLSearchParams();
    if (options.region) params.append('region', options.region);
    if (options.coverage) params.append('coverage', options.coverage);

    const response = await fetch(`${this.baseUrl}/api/b2b/packages?${params}`, {
      method: 'GET',
      headers: this.headers
    });

    if (!response.ok) {
      throw new Error(`Failed to get wholesale packages: ${response.status}`);
    }

    return await response.json();
  }

  /**
   * Get wallet balance for B2B customer
   * @returns {Promise<Object>} Wallet balance information
   */
  async getWalletBalance() {
    const response = await fetch(`${this.baseUrl}/api/wallet/balance`, {
      method: 'GET',
      headers: this.headers
    });

    if (!response.ok) {
      throw new Error(`Failed to get wallet balance: ${response.status}`);
    }

    return await response.json();
  }

  /**
   * Provision wholesale eSIM
   * @param {Object} order - Order details
   * @param {string} order.packageId - Package ID to provision
   * @param {number} order.quantity - Quantity to order
   * @returns {Promise<Object>} Provisioning result
   */
  async provisionWholesaleESIM(order) {
    const response = await fetch(`${this.baseUrl}/api/b2b/provision`, {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify(order)
    });

    if (!response.ok) {
      throw new Error(`Failed to provision wholesale eSIM: ${response.status}`);
    }

    return await response.json();
  }

  /**
   * Get B2B order history
   * @param {Object} options - Query options
   * @param {number} options.limit - Limit results
   * @param {number} options.offset - Offset results
   * @returns {Promise<Object>} Order history
   */
  async getOrderHistory(options = {}) {
    const params = new URLSearchParams();
    if (options.limit) params.append('limit', options.limit);
    if (options.offset) params.append('offset', options.offset);

    const response = await fetch(`${this.baseUrl}/api/b2b/orders?${params}`, {
      method: 'GET',
      headers: this.headers
    });

    if (!response.ok) {
      throw new Error(`Failed to get order history: ${response.status}`);
    }

    return await response.json();
  }

  /**
   * Get wholesale pricing for a package
   * @param {string} packageId - Package ID to get pricing for
   * @returns {Promise<Object>} Pricing information
   */
  async getWholesalePricing(packageId) {
    const response = await fetch(`${this.baseUrl}/api/b2b/pricing/${packageId}`, {
      method: 'GET',
      headers: this.headers
    });

    if (!response.ok) {
      throw new Error(`Failed to get wholesale pricing: ${response.status}`);
    }

    return await response.json();
  }
}

// Export for Node.js and browser
if (typeof module !== 'undefined' && module.exports) {
  module.exports = OytelB2BWholesale;
} else if (typeof window !== 'undefined') {
  window.OytelB2BWholesale = OytelB2BWholesale;
}
