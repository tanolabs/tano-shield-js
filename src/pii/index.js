/**
 * Tano Shield PII Redaction Module
 */

import { TanoShieldClient } from '../core/index.js';
import { ValidationError } from '../core/errors.js';

/**
 * PII Redaction client for Tano Shield
 */
export class PIIClient extends TanoShieldClient {
    /**
     * Create a new PII Redaction client
     * @param {Object} options - Client options
     */
    constructor(options = {}) {
        super(options);
    }

    /**
     * Redact PII from text
     * @param {Object} params - Redaction parameters
     * @param {string} params.text - The text to redact
     * @param {Array<string>} [params.entityTypes] - Specific entity types to redact
     * @param {boolean} [params.maskMode=false] - Whether to mask entities instead of removing them
     * @returns {Promise<Object>} - Redaction results
     */
    async redactText(params) {
        if (!params.text) {
            throw new ValidationError('Text is required');
        }

        const payload = {
            text: params.text,
            entity_types: params.entityTypes,
            mask_mode: params.maskMode,
        };

        return this.post(this.endpoints.PII_REDACTION, payload);
    }

    /**
     * Detect PII in text without redacting
     * @param {Object} params - Detection parameters
     * @param {string} params.text - The text to analyze
     * @param {Array<string>} [params.entityTypes] - Specific entity types to detect
     * @returns {Promise<Object>} - Detection results
     */
    async detectPII(params) {
        if (!params.text) {
            throw new ValidationError('Text is required');
        }

        const payload = {
            text: params.text,
            entity_types: params.entityTypes,
            detect_only: true,
        };

        return this.post(this.endpoints.PII_REDACTION, payload);
    }

    /**
     * Get supported PII entity types
     * @returns {Promise<Array<string>>} - List of supported entity types
     */
    async getSupportedEntityTypes() {
        return this.get(`${this.endpoints.PII_REDACTION}/entity-types`);
    }
}

export default PIIClient;