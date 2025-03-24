/**
 * Tano Shield - AI Security API Client
 *
 * A client library for interacting with the Tano Shield AI security services.
 */

// Export core components
export * from './core/index.js';

// Export Firewall module
export { default as FirewallClient } from './firewall/index.js';

// Export PII module
export { default as PIIClient } from './pii/index.js';

/**
 * Main Tano Shield client that provides access to all services
 */
import { CREDIT_CONSTANTS, TanoShieldClient } from './core/index.js';

import { FirewallClient } from './firewall/index.js';
import { PIIClient } from './pii/index.js';

export class TanoShield {
    /**
     * Create a new Tano Shield client with all services
     * @param {Object} options - Client options
     * @param {string} options.apiKey - API key for authentication
     * @param {string} options.baseUrl - Base URL for API requests
     * @param {number} options.timeout - Request timeout in milliseconds
     * @param {string} options.version - API version
     */
    constructor(options = {}) {
        this.options = options;

        // Initialize base client
        this.client = new TanoShieldClient(options);

        // Initialize service clients
        this.firewall = new FirewallClient(options);
        this.pii = new PIIClient(options);

        // Expose credit constants
        this.CREDIT_CONSTANTS = CREDIT_CONSTANTS;
    }

    /**
     * Set the API key for all clients
     * @param {string} apiKey - The API key
     */
    setApiKey(apiKey) {
        this.options.apiKey = apiKey;
        this.client.setApiKey(apiKey);
        this.firewall.setApiKey(apiKey);
        this.pii.setApiKey(apiKey);
    }
}

export default TanoShield;