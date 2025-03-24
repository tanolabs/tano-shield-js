/**
 * Tano Shield Firewall Module
 */

import { TanoShieldClient } from '../core/index.js';
import { ValidationError } from '../core/errors.js';

/**
 * Firewall client for Tano Shield
 */
export class FirewallClient extends TanoShieldClient {
    /**
     * Create a new Firewall client
     * @param {Object} options - Client options
     */
    constructor(options = {}) {
        super(options);
    }

    /**
     * Perform a firewall check on user input
     * @param {Object} params - Check parameters
     * @param {string} params.prompt - The original prompt (optional)
     * @param {string} params.system_prompt - The system prompt (optional)
     * @param {string} params.user_input - The user input to check
     * @param {string} params.response - The AI response to check (optional)
     * @param {string} params.event_id - A unique identifier for the event (optional)
     * @param {Array<string>} [params.securityChecks] - Specific security checks to perform
     * @returns {Promise<Object>} - Firewall check results
     */
    async checkInput(params) {
        if (!params.user_input) {
            throw new ValidationError('User input is required');
        }

        const payload = {
            prompt: params.prompt || params.user_input,
            system_prompt: params.system_prompt || '',
            user_input: params.user_input,
            response: params.response || '',
            event_id: params.event_id || `event-${Date.now()}`,
            securityChecks: params.securityChecks || [
                'sycophancy',
                'faithfulness',
                'harmfulness',
                'implausible_output',
                'information_disclosure',
                'jailbreak'
            ],
        };

        return this.post(this.endpoints.FIREWALL_CHECK, payload);
    }

    /**
     * Get firewall settings
     * @returns {Promise<Object>} - Firewall settings
     */
    async getSettings() {
        return this.get(`${this.endpoints.FIREWALL_CHECK}/settings`);
    }

    /**
     * Update firewall settings
     * @param {Object} settings - New settings
     * @param {Array<string>} [settings.defaultChecks] - Default checks to perform
     * @param {boolean} [settings.saveHistory] - Whether to save history
     * @returns {Promise<Object>} - Updated settings
     */
    async updateSettings(settings) {
        return this.post(`${this.endpoints.FIREWALL_CHECK}/settings`, settings);
    }

    /**
     * Get firewall call history
     * @param {Object} options - Query options
     * @param {number} [options.limit=10] - Maximum number of records to return
     * @param {boolean} [options.safe] - Filter by safety status
     * @param {string} [options.source] - Filter by source
     * @param {boolean} [options.includeAllSources] - Whether to include all sources
     * @returns {Promise<Array>} - Firewall call history
     */
    async getHistory(options = {}) {
        const queryParams = new URLSearchParams();

        if (options.limit) queryParams.append('limit', options.limit);
        if (options.safe !== undefined) queryParams.append('safe', options.safe);
        if (options.source) queryParams.append('source', options.source);
        if (options.includeAllSources) queryParams.append('includeAllSources', 'true');

        const queryString = queryParams.toString();
        const url = `${this.endpoints.FIREWALL_CHECK}/history${queryString ? `?${queryString}` : ''}`;

        return this.get(url);
    }

    /**
     * Get firewall analytics
     * @param {Object} options - Query options
     * @param {number} [options.days=30] - Number of days to analyze
     * @returns {Promise<Object>} - Firewall analytics
     */
    async getAnalytics(options = {}) {
        const queryParams = new URLSearchParams();

        if (options.days) queryParams.append('days', options.days);

        const queryString = queryParams.toString();
        const url = `${this.endpoints.FIREWALL_CHECK}/analytics${queryString ? `?${queryString}` : ''}`;

        return this.get(url);
    }
}

export default FirewallClient;