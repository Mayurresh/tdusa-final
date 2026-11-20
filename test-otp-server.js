/**
 * Local test server for OTP function
 * Run with: node test-otp-server.js
 * Then test with: curl -X POST http://localhost:3001/.netlify/functions/send-otp -H "Content-Type: application/json" -d '{"email": "test@example.com", "action": "send"}'
 */

const http = require('http');
const url = require('url');
const crypto = require('crypto');

// In-memory OTP store (same as Netlify function)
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

// Send email (mock - logs to console)
async function sendEmail(email, otp) {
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

// Handle requests
async function handleRequest(req, res) {
    const parsedUrl = url.parse(req.url, true);

    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    if (parsedUrl.pathname === '/.netlify/functions/send-otp' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            try {
                const { email, action, otp } = JSON.parse(body || '{}');

                if (!email || !email.includes('@')) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Valid email required' }));
                    return;
                }

                const normalizedEmail = email.toLowerCase().trim();

                if (action === 'verify') {
                    // Verify OTP
                    if (!otp || otp.length !== 6) {
                        res.writeHead(400, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ error: 'Valid 6-digit OTP required' }));
                        return;
                    }

                    const result = verifyOTP(normalizedEmail, otp);
                    res.writeHead(result.valid ? 200 : 400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(result));
                    return;
                }

                // Default: send OTP
                const otpCode = generateOTP();
                storeOTP(normalizedEmail, otpCode);

                await sendEmail(normalizedEmail, otpCode);

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    success: true,
                    message: 'OTP sent successfully',
                    devOTP: otpCode // For testing
                }));

            } catch (error) {
                console.error('OTP function error:', error);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Failed to process request' }));
            }
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not found' }));
    }
}

const server = http.createServer(handleRequest);
const PORT = 3001;

server.listen(PORT, () => {
    console.log(`Test OTP server running at http://localhost:${PORT}`);
    console.log(`Test endpoint: http://localhost:${PORT}/.netlify/functions/send-otp`);
});