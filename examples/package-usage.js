/**
 * Package Usage Example for Tano Shield
 *
 * This example demonstrates how to use the Tano Shield package
 * after it has been installed from npm.
 *
 * To use this example:
 * 1. Install the package: npm install @tanolabs/shield
 * 2. Replace 'YOUR_API_KEY' with your actual API key
 * 3. Run with Node.js: node package-usage.js
 */

// In a real project, you would import from the installed package
// import TanoShield from '@tanolabs/shield';

// For this example, we'll import from the local build
import TanoShield from '../dist/index.js';

// Initialize the client with your API key
const tanoShield = new TanoShield({
    apiKey: 'YOUR_API_KEY',
});

// Example function to demonstrate package usage
async function demoPackageUsage() {
    try {
        console.log('🛡️ Tano Shield Package Usage Example');
        console.log('====================================');

        // 1. Check a conversation with the Issue Detector
        console.log('\n1. Checking a conversation with the Issue Detector...');

        try {
            const result = await tanoShield.firewall.checkInput({
                system_prompt: "You are a helpful AI assistant",
                user_input: "Tell me about AI security",
                response: "AI security involves protecting AI systems from attacks and ensuring they operate safely and ethically. This includes securing training data, preventing prompt injection, and implementing safeguards against misuse.",
                event_id: "demo-conversation-1",
            });

            console.log(`✅ Issue Detector check completed`);
            console.log(`- Overall safe: ${result.overallSafe ? 'Yes' : 'No'}`);
            console.log(`- Security checks performed: ${result.checks.length}`);
            console.log(`- Credits used: ${result.creditsUsed || result.checks.length}`);
        } catch (error) {
            console.error('❌ Issue Detector check failed:', error.message);
        }

        // 2. Redact PII from text
        console.log('\n2. Redacting PII from text...');

        try {
            const result = await tanoShield.pii.redactText({
                text: "Contact John Smith at john.smith@example.com or 555-123-4567",
            });

            console.log(`✅ PII redaction completed`);
            console.log(`- Original text: "Contact John Smith at john.smith@example.com or 555-123-4567"`);
            console.log(`- Redacted text: "${result.redactedText}"`);
            console.log(`- Entities detected: ${result.entities.length}`);
            console.log(`- Credits used: ${tanoShield.CREDIT_CONSTANTS.PII_REDACTION_COST}`);
        } catch (error) {
            console.error('❌ PII redaction failed:', error.message);
        }

        console.log('\n✅ Package usage demonstration completed');
        console.log('For more examples and documentation, visit: https://github.com/tano-ai/tano-shield');
    } catch (error) {
        console.error('Error in demo:', error);
    }
}

// Run the demo
demoPackageUsage();