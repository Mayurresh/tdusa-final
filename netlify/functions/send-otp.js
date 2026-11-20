/**
 * Netlify Function: Send OTP Email
 *
 * This function sends a 6-digit OTP to the provided email.
 * In production, configure with a real email service (SendGrid, Mailgun, etc.)
 * For now, it logs the OTP to console for testing.
 */

const crypto = require('crypto');

// In-memory OTP store (use Redis or database in production)
const otpStore = new Map();

// Generate 6-digit OTP
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Store OTP with expiry (10 minutes)
function storeOTP(email, otp) {
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes
    otpStore.set(email.toLowerCase(), { otp, expiresAt });
}

// Verify OTP
function verifyOTP(email, otp) {
    const record = otpStore.get(email.toLowerCase());
    if (!record) return { valid: false, reason: 'OTP not found or expired' };

    if (Date.now() > record.expiresAt) {
        otpStore.delete(email.toLowerCase());
        return { valid: false, reason: 'OTP expired' };
    }

    if (record.otp !== otp) {
        return { valid: false, reason: 'Invalid OTP' };
    }

    // OTP valid - delete it (one-time use)
    otpStore.delete(email.toLowerCase());
    return { valid: true };
}

// Send email (mock - replace with real email service)
async function sendEmail(email, otp) {
    // TODO: Replace with real email service (SendGrid, Mailgun, etc.)
    // Example with SendGrid:
    /*
    const sgMail = require('@sendgrid/mail');
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    const msg = {
        to: email,
        from: 'noreply@tdusasl.com',
        subject: 'TDUSA Admin Panel - Your OTP Code',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="background: linear-gradient(135deg, #0553f1, #00d4aa); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
                    <h1 style="color: white; margin: 0;">TDUSA Admin Panel</h1>
                </div>
                <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 12px 12px;">
                    <p style="font-size: 16px; color: #333;">Your One-Time Password (OTP) for admin access:</p>
                    <div style="background: white; border: 2px solid #0553f1; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0;">
                        <span style="font-size: 32px; font-weight: bold; color: #0553f1; letter-spacing: 8px;">${otp}</span>
                    </div>
                    <p style="font-size: 14px; color: #666;">This OTP is valid for 10 minutes. Do not share it with anyone.</p>
                    <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
                    <p style="font-size: 12px; color: #999;">If you didn't request this, please ignore this email.</p>
                </div>
            </div>
        `
    };

    await sgMail.send(msg);
    */

    // MOCK: Log to console for testing
    console.log(`\n=== OTP EMAIL ===`);
    console.log(`To: ${email}`);
    console.log(`Subject: TDUSA Admin Panel - Your OTP Code`);
    console.log(`OTP: ${otp}`);
    console.log(`Expires: 10 minutes`);
    console.log(`==================\n`);

    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return { success: true };
}

exports.handler = async (event, context) => {
    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
    }

    try {
        const { email, action, otp } = JSON.parse(event.body || '{}');

        if (!email || !email.includes('@')) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: 'Valid email required' })
            };
        }

        const normalizedEmail = email.toLowerCase().trim();

        if (action === 'verify') {
            // Verify OTP
            if (!otp || otp.length !== 6) {
                return {
                    statusCode: 400,
                    body: JSON.stringify({ error: 'Valid 6-digit OTP required' })
                };
            }

            const result = verifyOTP(normalizedEmail, otp);
            return {
                statusCode: result.valid ? 200 : 400,
                body: JSON.stringify(result)
            };
        }

        // Default: send OTP
        const otpCode = generateOTP();
        storeOTP(normalizedEmail, otpCode);

        await sendEmail(normalizedEmail, otpCode);

        return {
            statusCode: 200,
            body: JSON.stringify({
                success: true,
                message: 'OTP sent successfully',
                // Only in development - remove in production
                ...(process.env.NODE_ENV !== 'production' && { devOTP: otpCode })
            })
        };

    } catch (error) {
        console.error('OTP function error:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to process request' })
        };
    }
};