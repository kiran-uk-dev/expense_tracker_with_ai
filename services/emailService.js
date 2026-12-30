const { BrevoClient } = require('@getbrevo/brevo');

const brevo = new BrevoClient({
    apiKey: process.env.BREVO_API_KEY
});

async function sendResetPasswordEmail(toEmail) {
    return await brevo.transactionalEmails.sendTransacEmail({
        subject: 'Reset Your Password - Expense Tracker',
        htmlContent: `
            <html>
                <body>
                    <h2>Password Reset Request</h2>
                    <p>Hello,</p>
                    <p>We received a request to reset the password for your Expense Tracker account.</p>
                    <p>This is a dummy email confirming that our password reset mail service is working.</p>
                </body>
            </html>
        `,
        sender: {
            name: 'Expense Tracker',
            email: process.env.SENDER_EMAIL
        },
        to: [{ email: toEmail }]
    });
}

module.exports = { sendResetPasswordEmail };
