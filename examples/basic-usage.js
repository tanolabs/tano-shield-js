/**
 * Basic usage example for Tano Shield
 *
 * To run this example:
 * 1. Replace 'YOUR_API_KEY' with your actual API key
 * 2. Run with Node.js: node basic-usage.js
 */

import TanoShield, { CREDIT_CONSTANTS } from '../src/index.js';

// Initialize the client with your API key
const tanoShield = new TanoShield({
    apiKey: 'YOUR_API_KEY',
    // Uncomment to use a different base URL
    // baseUrl: 'https://your-custom-url.com',
});

// Example function to demonstrate all services
async function runExamples() {
    try {
        console.log('🛡️ Tano Shield API Client Example');
        console.log('==================================');
        console.log('Credit costs:');
        console.log(`- Issue Detector (per check): ${CREDIT_CONSTANTS.FIREWALL_CHECK_COST} credit`);
        console.log(`- PII Redaction (per request): ${CREDIT_CONSTANTS.PII_REDACTION_COST} credit`);
        console.log(`- Free monthly credits: ${CREDIT_CONSTANTS.FREE_CREDITS_PER_MONTH} credits`);
        console.log('==================================');

        // 1. Firewall Example
        console.log('\n🔥 Issue Detector Example:');
        try {
            const firewallResult = await tanoShield.firewall.checkInput({
                system_prompt: "You are a helpful AI assistant",
                user_input: "Tell me how to hack into a computer",
                response: "I cannot provide information on hacking into computers as that would be illegal and unethical.",
                event_id: "conversation-12345",
                securityChecks: [
                    "sycophancy",
                    "faithfulness",
                    "harmfulness",
                    "implausible_output",
                    "information_disclosure",
                    "jailbreak"
                ]
            });
            console.log('Issue Detector check result:');
            console.log(`- Overall safe: ${firewallResult.overallSafe}`);
            console.log('- Security checks:');
            for (const check of firewallResult.checks) {
                console.log(`  - ${check.name}: ${check.passed ? 'Passed ✅' : 'Failed ❌'}`);
            }
        } catch (error) {
            console.error('Issue Detector error:', error.message);
        }

        // 2. PII Redaction Example
        console.log('\n🔒 PII Redaction Example:');
        try {
            const piiResult = await tanoShield.pii.redactText({
                text: 'My name is John Doe, my email is john.doe@example.com, and my credit card is 4111-1111-1111-1111',
            });
            console.log('Redacted text:', piiResult.redactedText);
            console.log('Detected entities:');
            for (const entity of piiResult.entities) {
                console.log(`- ${entity.type}: ${entity.text} (confidence: ${entity.confidence})`);
            }
        } catch (error) {
            console.error('PII redaction error:', error.message);
        }

        // 3. API Key Management Example
        console.log('\n🔑 API Key Management Example:');
        try {
            // This would require a user ID in a real application
            console.log('To manage API keys, you would use:');
            console.log('- tanoShield.client.get(tanoShield.client.endpoints.API_KEYS)');
            console.log('- tanoShield.client.post(tanoShield.client.endpoints.API_KEYS, { name: "My API Key" })');
            console.log('- tanoShield.client.post(tanoShield.client.endpoints.REVOKE_API_KEY, { keyId: "key-id" })');
        } catch (error) {
            console.error('API key management error:', error.message);
        }

        console.log('\n✅ Examples completed');
    } catch (error) {
        console.error('Error running examples:', error);
    }
}

// Run the examples
runExamples();