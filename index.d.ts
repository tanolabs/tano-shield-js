/**
 * Type definitions for tano-shield
 */

declare module 'tano-shield' {
  export interface TanoShieldOptions {
    apiKey: string;
    baseUrl?: string;
    timeout?: number;
    version?: string;
  }

  export interface RequestOptions {
    headers?: Record<string, string>;
    [key: string]: any;
  }

  // Credit constants
  export const CREDIT_CONSTANTS: {
    FREE_CREDITS_PER_MONTH: number;
    FIREWALL_CHECK_COST: number;
    PII_REDACTION_COST: number;
  };

  // Error classes
  export class TanoShieldError extends Error {
    code: string;
    status: number | null;
    data: any;
    constructor(message: string, code?: string, status?: number | null, data?: any);
  }

  export class AuthenticationError extends TanoShieldError {
    constructor(message?: string, data?: any);
  }

  export class ApiRequestError extends TanoShieldError {
    constructor(message?: string, status?: number | null, data?: any);
  }

  export class InsufficientCreditsError extends TanoShieldError {
    constructor(message?: string, data?: any);
  }

  export class ValidationError extends TanoShieldError {
    constructor(message?: string, data?: any);
  }

  export class RateLimitError extends TanoShieldError {
    constructor(message?: string, data?: any);
  }

  // Base client
  export class TanoShieldClient {
    endpoints: Record<string, string>;
    
    constructor(options?: TanoShieldOptions);
    setApiKey(apiKey: string): void;
    getAuthHeaders(): Record<string, string>;
    request(method: string, url: string, data?: any, options?: RequestOptions): Promise<any>;
    get(url: string, options?: RequestOptions): Promise<any>;
    post(url: string, data: any, options?: RequestOptions): Promise<any>;
    put(url: string, data: any, options?: RequestOptions): Promise<any>;
    delete(url: string, options?: RequestOptions): Promise<any>;
  }

  // Firewall client
  export interface FirewallCheckParams {
    prompt?: string;
    system_prompt?: string;
    user_input: string;
    response?: string;
    event_id?: string;
    securityChecks?: string[];
  }

  export interface FirewallSettings {
    defaultChecks?: string[];
    saveHistory?: boolean;
  }

  export interface FirewallHistoryOptions {
    limit?: number;
    safe?: boolean;
    source?: string;
    includeAllSources?: boolean;
  }

  export interface FirewallAnalyticsOptions {
    days?: number;
  }

  export class FirewallClient extends TanoShieldClient {
    constructor(options?: TanoShieldOptions);
    checkInput(params: FirewallCheckParams): Promise<any>;
    getSettings(): Promise<any>;
    updateSettings(settings: FirewallSettings): Promise<any>;
    getHistory(options?: FirewallHistoryOptions): Promise<any>;
    getAnalytics(options?: FirewallAnalyticsOptions): Promise<any>;
  }

  // PII client
  export interface PIIRedactionParams {
    text: string;
    entityTypes?: string[];
    maskMode?: boolean;
  }

  export interface PIIDetectionParams {
    text: string;
    entityTypes?: string[];
  }

  export class PIIClient extends TanoShieldClient {
    constructor(options?: TanoShieldOptions);
    redactText(params: PIIRedactionParams): Promise<any>;
    detectPII(params: PIIDetectionParams): Promise<any>;
    getSupportedEntityTypes(): Promise<string[]>;
  }

  // Main client
  export class TanoShield {
    client: TanoShieldClient;
    firewall: FirewallClient;
    pii: PIIClient;
    CREDIT_CONSTANTS: typeof CREDIT_CONSTANTS;
    
    constructor(options: TanoShieldOptions);
    setApiKey(apiKey: string): void;
  }

  export default TanoShield;
}