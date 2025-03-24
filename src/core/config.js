/**
 * Tano Shield API Configuration
 */

/**
 * Default API configuration
 */
const DEFAULT_CONFIG = {
    baseUrl: 'https://api.tanolabs.com',
    timeout: 30000, // 30 seconds
    version: 'v1',
};

/**
 * API endpoints
 * @param {string} baseUrl - The base URL for the API
 * @param {string} version - The API version
 * @returns {Object} - Object containing all API endpoints
 */
export const getEndpoints = (baseUrl, version = 'v1') => {
    const apiBase = `${baseUrl}/api/${version}`;

    return {
        // Credit system endpoints
        CREDITS: `${apiBase}/credits`,
        CREDIT_LOGS: `${apiBase}/credits/logs`,

        // API key management endpoints
        API_KEYS: `${apiBase}/api-keys`,
        REVOKE_API_KEY: `${apiBase}/api-keys/revoke`,
        TOGGLE_API_KEY: `${apiBase}/api-keys/toggle`,

        // Security endpoints
        FIREWALL_CHECK: `${apiBase}/firewall-check`,
        PII_REDACTION: `${apiBase}/pii-redaction`,
        TEST_CORS: `${apiBase}/test-cors`,
    };
};

/**
 * Credit constants
 */
export const CREDIT_CONSTANTS = {
    FREE_CREDITS_PER_MONTH: 1000,
    FIREWALL_CHECK_COST: 1,
    PII_REDACTION_COST: 1,
};

export default DEFAULT_CONFIG;