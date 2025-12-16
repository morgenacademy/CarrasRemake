const { createMollieClient } = require('@mollie/api-client');

// Initialize Mollie with the API key from environment variables
// Note: User needs to set MOLLIE_API_KEY in Netlify dashboard
const mollieClient = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY || 'test_placeholder_key_MustBeSetInEnv' });

exports.handler = async (event, context) => {
    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const data = JSON.parse(event.body);

        // Basic validation
        if (!data.amount) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: 'Amount is required' })
            };
        }

        // Create payment
        const payment = await mollieClient.payments.create({
            amount: {
                currency: 'EUR',
                value: data.amount, // e.g. "24.50"
            },
            description: data.description || 'Catering Carras Order',
            redirectUrl: data.redirectUrl || 'https://www.carras.nl/catering', // Fallback, should probably be a success page
            webhookUrl: process.env.URL ? `${process.env.URL}/.netlify/functions/payment-webhook` : undefined, // Automatic webhook URL on Netlify
            metadata: {
                orderId: data.orderId,
                customerEmail: data.email
            }
        });

        // Return the checkout URL to the frontend
        return {
            statusCode: 200,
            body: JSON.stringify({ checkoutUrl: payment._links.checkout.href }),
        };

    } catch (error) {
        console.error('Mollie Error:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message })
        };
    }
};
