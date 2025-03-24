/**
 * Simple test script for Tano Shield
 *
 * This script tests the basic functionality of the Tano Shield client.
 * It doesn't make actual API calls but verifies that the client is properly configured.
 */

import TanoShield, {
    CREDIT_CONSTANTS,
    FirewallClient,
    PIIClient,
    TanoShieldError,
    ValidationError
} from '../src/index.js';

// Test main client initialization
function testMainClient() {
    console.log('Testing main client initialization...');

    const client = new TanoShield({
        apiKey: 'test-api-key',
        baseUrl: 'https://test-api.example.com',
    });

    console.assert(client.firewall instanceof FirewallClient, 'firewall should be a FirewallClient instance');
    console.assert(client.pii instanceof PIIClient, 'pii should be a PIIClient instance');
    console.assert(client.CREDIT_CONSTANTS === CREDIT_CONSTANTS, 'CREDIT_CONSTANTS should be exposed');

    console.log('✅ Main client initialized correctly');
}

// Test individual clients
function testIndividualClients() {
    console.log('\nTesting individual clients...');

    const firewall = new FirewallClient({ apiKey: 'test-api-key' });
    const pii = new PIIClient({ apiKey: 'test-api-key' });

    console.assert(typeof firewall.checkInput === 'function', 'firewall.checkInput should be a function');
    console.assert(typeof pii.redactText === 'function', 'pii.redactText should be a function');

    console.log('✅ Individual clients initialized correctly');
}

// Test error classes
function testErrorClasses() {
    console.log('\nTesting error classes...');

    const baseError = new TanoShieldError('Test error', 'TEST_ERROR', 400);
    console.assert(baseError instanceof Error, 'TanoShieldError should extend Error');
    console.assert(baseError.code === 'TEST_ERROR', 'Error code should be set correctly');

    const validationError = new ValidationError('Validation failed');
    console.assert(validationError instanceof TanoShieldError, 'ValidationError should extend TanoShieldError');
    console.assert(validationError.code === 'VALIDATION_ERROR', 'ValidationError code should be set correctly');

    console.log('✅ Error classes work correctly');
}

// Test credit constants
function testCreditConstants() {
    console.log('\nTesting credit constants...');

    console.assert(typeof CREDIT_CONSTANTS === 'object', 'CREDIT_CONSTANTS should be an object');
    console.assert(typeof CREDIT_CONSTANTS.FREE_CREDITS_PER_MONTH === 'number', 'FREE_CREDITS_PER_MONTH should be a number');
    console.assert(typeof CREDIT_CONSTANTS.FIREWALL_CHECK_COST === 'number', 'FIREWALL_CHECK_COST should be a number');
    console.assert(typeof CREDIT_CONSTANTS.PII_REDACTION_COST === 'number', 'PII_REDACTION_COST should be a number');

    console.log('✅ Credit constants work correctly');
}

// Test firewall client parameters
async function testFirewallClient() {
    console.log('\nTesting firewall client parameters...');

    const firewall = new FirewallClient({ apiKey: 'test-api-key' });

    // Test validation error
    try {
        await firewall.checkInput({});
        console.assert(false, 'Should have thrown a validation error');
    } catch (error) {
        console.assert(error instanceof ValidationError, 'Should throw a ValidationError');
        console.assert(error.message.includes('required'), 'Error message should mention required field');
        console.log('✅ Validation error works correctly');
    }

    // Mock the post method to avoid actual API calls
    const originalPost = firewall.post;
    firewall.post = (url, data) => {
        console.assert(url === firewall.endpoints.FIREWALL_CHECK, 'URL should be the firewall check endpoint');
        console.assert(data.user_input === 'test input', 'user_input should be passed correctly');
        console.assert(data.system_prompt === 'test prompt', 'system_prompt should be passed correctly');
        console.assert(Array.isArray(data.securityChecks), 'securityChecks should be an array');
        return Promise.resolve({ success: true });
    };

    // Test with valid parameters
    try {
        await firewall.checkInput({
            user_input: 'test input',
            system_prompt: 'test prompt',
        });
        console.log('✅ Firewall client parameters work correctly');
    } finally {
        // Restore original method
        firewall.post = originalPost;
    }
}

// Run all tests
async function runTests() {
    console.log('🧪 Running Tano Shield tests...');
    console.log('===============================');

    try {
        testMainClient();
        testIndividualClients();
        testErrorClasses();
        testCreditConstants();
        await testFirewallClient();

        console.log('\n🎉 All tests passed!');
    } catch (error) {
        console.error('\n❌ Test failed:', error);
        process.exit(1);
    }
}

runTests().catch(error => {
    console.error('Unhandled error:', error);
    process.exit(1);
});