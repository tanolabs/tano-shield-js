/**
 * Tano Shield Base Client
 */

import { ApiRequestError, AuthenticationError, createErrorFromResponse } from './errors.js';
import DEFAULT_CONFIG, { getEndpoints } from './config.js';

import axios from 'axios';

/**
 * Base client for Tano Shield API
 */
export class TanoShieldClient {
    /**
     * Create a new Tano Shield client
     * @param {Object} options - Client options
     * @param {string} options.apiKey - API key for authentication
     * @param {string} options.baseUrl - Base URL for API requests
     * @param {number} options.timeout - Request timeout in milliseconds
     * @param {string} options.version - API version
     */
    constructor(options = {}) {
        this.apiKey = options.apiKey;
        this.baseUrl = options.baseUrl || DEFAULT_CONFIG.baseUrl;
        this.timeout = options.timeout || DEFAULT_CONFIG.timeout;
        this.version = options.version || DEFAULT_CONFIG.version;

        // Initialize endpoints
        this.endpoints = getEndpoints(this.baseUrl, this.version);

        // Create axios instance
        this.http = axios.create({
            baseURL: this.baseUrl,
            timeout: this.timeout,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        // Add response interceptor for error handling
        this.http.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response) {
                    throw createErrorFromResponse(error.response, 'API request failed');
                } else if (error.request) {
                    throw new ApiRequestError('No response received from server');
                } else {
                    throw new ApiRequestError(`Request error: ${error.message}`);
                }
            }
        );
    }

    /**
     * Set the API key
     * @param {string} apiKey - The API key
     */
    setApiKey(apiKey) {
        this.apiKey = apiKey;
    }

    /**
     * Get authorization headers
     * @returns {Object} - Headers object with authorization
     */
    getAuthHeaders() {
        if (!this.apiKey) {
            throw new AuthenticationError('API key is required');
        }

        return {
            'Authorization': `Bearer ${this.apiKey}`,
        };
    }

    /**
     * Make an authenticated request to the API
     * @param {string} method - HTTP method
     * @param {string} url - Request URL
     * @param {Object} data - Request data
     * @param {Object} options - Additional options
     * @returns {Promise<Object>} - Response data
     */
    async request(method, url, data = null, options = {}) {
        const headers = {
            ...this.getAuthHeaders(),
            ...options.headers,
        };

        try {
            const response = await this.http.request({
                method,
                url,
                data,
                headers,
                ...options,
            });

            return response.data;
        } catch (error) {
            // If error is already a TanoShieldError, rethrow it
            if (error.name && error.name.includes('TanoShieldError')) {
                throw error;
            }

            // Otherwise, create a new error
            throw new ApiRequestError(`Request failed: ${error.message}`);
        }
    }

    /**
     * Make a GET request
     * @param {string} url - Request URL
     * @param {Object} options - Request options
     * @returns {Promise<Object>} - Response data
     */
    async get(url, options = {}) {
        return this.request('GET', url, null, options);
    }

    /**
     * Make a POST request
     * @param {string} url - Request URL
     * @param {Object} data - Request data
     * @param {Object} options - Request options
     * @returns {Promise<Object>} - Response data
     */
    async post(url, data, options = {}) {
        return this.request('POST', url, data, options);
    }

    /**
     * Make a PUT request
     * @param {string} url - Request URL
     * @param {Object} data - Request data
     * @param {Object} options - Request options
     * @returns {Promise<Object>} - Response data
     */
    async put(url, data, options = {}) {
        return this.request('PUT', url, data, options);
    }

    /**
     * Make a DELETE request
     * @param {string} url - Request URL
     * @param {Object} options - Request options
     * @returns {Promise<Object>} - Response data
     */
    async delete(url, options = {}) {
        return this.request('DELETE', url, null, options);
    }
}

export default TanoShieldClient;