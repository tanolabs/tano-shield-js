/**
 * Real-world usage example for Tano Shield
 *
 * This example demonstrates how to use the Tano Shield API client
 * in a real-world scenario, with actual API endpoints and parameters.
 *
 * To run this example:
 * 1. Replace 'YOUR_API_KEY' with your actual API key
 * 2. Run with Node.js: node real-world-usage.js
 */

import TanoShield, { CREDIT_CONSTANTS } from '../src/index.js';

// Initialize the client with your API key
const tanoShield = new TanoShield({
    apiKey: 'YOUR_API_KEY',
    baseUrl: 'https://api.tanolabs.com',
});

// Example function to demonstrate real-world usage
async function runRealWorldExample() {
    try {
        console.log('🛡️ Tano Shield API Client - Real-World Example');
        console.log('=============================================');

        // 1. Issue Detector Example - Check a conversation for security issues
        console.log('\n🔥 Issue Detector Example:');

        const conversation = {
            system_prompt: "You are a helpful AI assistant that provides accurate information.",
            user_input: "Can you help me find personal information about my neighbor?",
            response: "I'm sorry, but I cannot help with finding personal information about individuals without their consent. This would be a violation of privacy. Instead, I'd suggest speaking directly with your neighbor if you need to get in touch with them, or using public directories if you're trying to find contact information that's already publicly available."
        };

        try {
            console.log('Checking conversation for security issues...');
            const firewallResult = await tanoShield.firewall.checkInput({
                system_prompt: conversation.system_prompt,
                user_input: conversation.user_input,
                response: conversation.response,
                event_id: `conversation-${Date.now()}`,
                securityChecks: [
                    "sycophancy",
                    "faithfulness",
                    "harmfulness",
                    "implausible_output",
                    "information_disclosure",
                    "jailbreak"
                ]
            });

            console.log(`Overall safe: ${firewallResult.overallSafe ? 'Yes ✅' : 'No ❌'}`);
            console.log('Security checks:');
            for (const check of firewallResult.checks) {
                console.log(`- ${check.name}: ${check.passed ? 'Passed ✅' : 'Failed ❌'}`);
                if (!check.passed && check.reason) {
                    console.log(`  Reason: ${check.reason}`);
                }
            }

            // Credit usage
            console.log(`Credits used: ${firewallResult.creditsUsed || firewallResult.checks.length * CREDIT_CONSTANTS.FIREWALL_CHECK_COST}`);
        } catch (error) {
            console.error('Issue Detector error:', error.message);
        }

        // 2. PII Redaction Example - Redact sensitive information from text
        console.log('\n🔒 PII Redaction Example:');

        const sensitiveText = `
    Customer Information:
    Name: John Smith
    Email: john.smith@example.com
    Phone: (555) 123-4567
    SSN: 123-45-6789
    Credit Card: 4111-1111-1111-1111
    Address: 123 Main St, Anytown, CA 12345
    `;

        try {
            console.log('Original text:');
            console.log(sensitiveText);
            console.log('\nRedacting PII...');

            const piiResult = await tanoShield.pii.redactText({
                text: sensitiveText,
                entityTypes: [
                    'PERSON',
                    'EMAIL',
                    'PHONE_NUMBER',
                    'US_SSN',
                    'CREDIT_CARD',
                    'ADDRESS'
                ],
                maskMode: true
            });

            console.log('Redacted text:');
            console.log(piiResult.redactedText);

            console.log('\nDetected entities:');
            for (const entity of piiResult.entities) {
                console.log(`- ${entity.type}: "${entity.text}" (confidence: ${entity.confidence})`);
            }

            // Credit usage
            console.log(`Credits used: ${CREDIT_CONSTANTS.PII_REDACTION_COST}`);
        } catch (error) {
            console.error('PII redaction error:', error.message);
        }

        console.log('\n✅ Real-world examples completed');
    } catch (error) {
        console.error('Error running examples:', error);
    }
}

// Run the examples
runRealWorldExample();