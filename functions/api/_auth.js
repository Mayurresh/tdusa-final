/**
 * Shared authentication helpers for TDUSA Pages Functions.
 * Uses Web Crypto (HMAC-SHA256 signed session cookies, PBKDF2 password hashes).
 */

const COOKIE_NAME = 'tdusa_session';
const encoder = new TextEncoder();

export const ALLOWED_KEYS = [
    'content',
    'committee',
    'committeeYear',
    'monitoringCommittee',
    'events',
    'gallery',
    'pilotExam',
    'pilotExamYear',
    'pastPapers',
    'patrons',
    'auditor',
    'vizhuthuhal',
    'eventSlide'
];

export function json(data, status = 200, headers = {}) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            ...headers
        }
    });
}

function toBase64Url(bytes) {
    let binary = '';
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    for (let i = 0; i < arr.length; i++) binary += String.fromCharCode(arr[i]);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
    const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

function hexToBytes(hex) {
    const clean = String(hex || '').trim();
    if (!clean || clean.length % 2 !== 0 || /[^0-9a-f]/i.test(clean)) return null;
    const out = new Uint8Array(clean.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.substr(i * 2, 2), 16);
    return out;
}

/** Constant-time comparison of two strings (compares SHA-256 digests). */
async function safeEqual(a, b) {
    const [ha, hb] = await Promise.all([
        crypto.subtle.digest('SHA-256', encoder.encode(String(a))),
        crypto.subtle.digest('SHA-256', encoder.encode(String(b)))
    ]);
    const ua = new Uint8Array(ha);
    const ub = new Uint8Array(hb);
    let diff = 0;
    for (let i = 0; i < ua.length; i++) diff |= ua[i] ^ ub[i];
    return diff === 0;
}

async function hmacKey(secret) {
    return crypto.subtle.importKey(
        'raw',
        encoder.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign', 'verify']
    );
}

export async function createSessionToken(email, secret, ttlSeconds) {
    const now = Math.floor(Date.now() / 1000);
    const payload = { sub: email, iat: now, exp: now + ttlSeconds };
    const body = toBase64Url(encoder.encode(JSON.stringify(payload)));
    const sig = await crypto.subtle.sign('HMAC', await hmacKey(secret), encoder.encode(body));
    return `${body}.${toBase64Url(sig)}`;
}

export async function verifySessionToken(token, secret) {
    if (!token || !secret) return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    try {
        const sig = fromBase64Url(parts[1]);
        const valid = await crypto.subtle.verify('HMAC', await hmacKey(secret), sig, encoder.encode(parts[0]));
        if (!valid) return null;
        const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[0])));
        if (!payload || !payload.sub || !payload.exp) return null;
        if (payload.exp < Math.floor(Date.now() / 1000)) return null;
        return payload;
    } catch {
        return null;
    }
}

export function parseCookies(request) {
    const header = request.headers.get('Cookie') || '';
    const out = {};
    header.split(';').forEach(part => {
        const idx = part.indexOf('=');
        if (idx === -1) return;
        const key = part.slice(0, idx).trim();
        const value = part.slice(idx + 1).trim();
        if (key) out[key] = decodeURIComponent(value);
    });
    return out;
}

export async function getSession(request, env) {
    if (!env || !env.SESSION_SECRET) return null;
    const cookies = parseCookies(request);
    const token = cookies[COOKIE_NAME];
    if (!token) return null;
    return verifySessionToken(token, env.SESSION_SECRET);
}

export function buildSessionCookie(token, ttlSeconds, secure) {
    const parts = [
        `${COOKIE_NAME}=${encodeURIComponent(token)}`,
        'Path=/',
        'HttpOnly',
        'SameSite=Lax',
        `Max-Age=${ttlSeconds}`
    ];
    if (secure) parts.push('Secure');
    return parts.join('; ');
}

export function buildClearCookie(secure) {
    const parts = [`${COOKIE_NAME}=`, 'Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=0'];
    if (secure) parts.push('Secure');
    return parts.join('; ');
}

async function verifyPbkdf2(password, storedHash) {
    // Format: pbkdf2_sha256$<iterations>$<saltHex>$<hashHex>
    const parts = String(storedHash || '').trim().split('$');
    if (parts.length !== 4 || parts[0] !== 'pbkdf2_sha256') return false;
    const iterations = parseInt(parts[1], 10);
    const salt = hexToBytes(parts[2]);
    const expected = hexToBytes(parts[3]);
    if (!iterations || iterations < 1000 || !salt || !expected) return false;
    const keyMaterial = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
        keyMaterial,
        expected.length * 8
    );
    const actual = new Uint8Array(bits);
    if (actual.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i];
    return diff === 0;
}

export async function verifyCredentials(email, password, env) {
    const expectedEmail = String(env.ADMIN_EMAIL || '').trim().toLowerCase();
    if (!expectedEmail || !email) return false;

    const emailOk = await safeEqual(email, expectedEmail);

    let passwordOk = false;
    if (env.ADMIN_PASSWORD_HASH) {
        passwordOk = await verifyPbkdf2(password, env.ADMIN_PASSWORD_HASH);
    } else if (env.ADMIN_PASSWORD) {
        passwordOk = await safeEqual(password, String(env.ADMIN_PASSWORD));
    }

    return emailOk && passwordOk;
}

export function isConfigured(env) {
    return !!(env && env.ADMIN_EMAIL && (env.ADMIN_PASSWORD || env.ADMIN_PASSWORD_HASH) && env.SESSION_SECRET);
}
