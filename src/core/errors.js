/**
 * Tano Shield Error Classes
 */

/**
 * Base error class for Tano Shield
 */
export class TanoShieldError extends Error {
    constructor(message, code = 'UNKNOWN_ERROR', status = null, data = null) {
        super(message);
        this.name = this.constructor.name;
        this.code = code;
        this.status = status;
        this.data = data;

        // Maintains proper stack trace for where our error was thrown
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

/**
 * Authentication error
 */
export class AuthenticationError extends TanoShieldError {
    constructor(message = 'Authentication failed', data = null) {
        super(message, 'AUTHENTICATION_ERROR', 401, data);
    }
}

/**
 * API request error
 */
export class ApiRequestError extends TanoShieldError {
    constructor(message = 'API request failed', status = null, data = null) {
        super(message, 'API_REQUEST_ERROR', status, data);
    }
}

/**
 * Insufficient credits error
 */
export class InsufficientCreditsError extends TanoShieldError {
    constructor(message = 'Insufficient credits', data = null) {
        super(message, 'INSUFFICIENT_CREDITS', 402, data);
    }
}

/**
 * Validation error
 */
export class ValidationError extends TanoShieldError {
    constructor(message = 'Validation failed', data = null) {
        super(message, 'VALIDATION_ERROR', 400, data);
    }
}

/**
 * Rate limit error
 */
export class RateLimitError extends TanoShieldError {
    constructor(message = 'Rate limit exceeded', data = null) {
        super(message, 'RATE_LIMIT_ERROR', 429, data);
    }
}

/**
 * Create an error from an API response
 * @param {Object} response - The API response
 * @param {string} defaultMessage - Default error message
 * @returns {TanoShieldError} - The appropriate error instance
 */
export function createErrorFromResponse(response, defaultMessage = 'API request failed') {
    const status = response.status;
    let errorData;

    try {
        errorData = response.data;
    } catch (e) {
        errorData = null;
    }

    const message = errorData?.error || errorData?.message || defaultMessage;

    switch (status) {
        case 401:
            return new AuthenticationError(message, errorData);
        case 402:
            return new InsufficientCreditsError(message, errorData);
        case 400:
            return new ValidationError(message, errorData);
        case 429:
            return new RateLimitError(message, errorData);
        default:
            return new ApiRequestError(message, status, errorData);
    }
}