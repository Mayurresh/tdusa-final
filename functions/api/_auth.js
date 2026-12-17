/**
 * Shared authentication helpers for TDUSA Pages Functions.
 *
 * Admin login uses Google Sign-In (Google Identity Services):
 * - The browser receives a Google ID token (JWT) and posts it to /api/login.
 * - The server verifies the token with Google's tokeninfo endpoint.
 * - Only the fixed owner email and up to MAX_EXTRA_ADMINS emails stored in
 *   Cloudflare KV (`auth:admins`) are allowed in.
 * - Sessions are HMAC-SHA256 signed, HTTP-only cookies that expire after 1 hour.
 */

const COOKIE_NAME = 'tdusa_session';
const encoder = new TextEncoder();

export const SESSION_TTL_SECONDS = 60 * 60; // 1 hour
export const MAX_EXTRA_ADMINS = 4;
export const DEFAULT_OWNER_EMAIL = 'smayurresh@gmail.com';

const ADMINS_KV_KEY = 'auth:admins';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

async function hmacKey(secret) {
    return crypto.subtle.importKey(
        'raw',
        encoder.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign', 'verify']
    );
}

export function normalizeEmail(value) {
    return String(value || '').trim().toLowerCase();
}

export function isValidEmail(value) {
    const email = normalizeEmail(value);
    return email.length <= 254 && EMAIL_RE.test(email);
}

export function getOwnerEmail(env) {
    const configured = normalizeEmail(env && env.OWNER_EMAIL);
    return configured || DEFAULT_OWNER_EMAIL;
}

/** Extra (non-owner) admin emails stored in KV. Always returns a clean, capped list. */
export async function getExtraAdmins(env) {
    if (!env || !env.TDUSA_KV) return [];
    const owner = getOwnerEmail(env);
    try {
        const stored = await env.TDUSA_KV.get(ADMINS_KV_KEY, 'json');
        const list = Array.isArray(stored) ? stored : (stored && Array.isArray(stored.emails) ? stored.emails : []);
        const clean = [];
        for (const raw of list) {
            const email = normalizeEmail(raw);
            if (!isValidEmail(email) || email === owner || clean.includes(email)) continue;
            clean.push(email);
            if (clean.length >= MAX_EXTRA_ADMINS) break;
        }
        return clean;
    } catch {
        // If KV cannot be read, fail closed for extra admins (owner still works).
        return [];
    }
}

export async function getAuthorizedAdmins(env) {
    return {
        owner: getOwnerEmail(env),
        extras: await getExtraAdmins(env)
    };
}

export async function isAuthorizedEmail(email, env) {
    const target = normalizeEmail(email);
    if (!target) return false;
    if (target === getOwnerEmail(env)) return true;
    const extras = await getExtraAdmins(env);
    return extras.includes(target);
}

export async function saveExtraAdmins(env, emails) {
    if (!env || !env.TDUSA_KV) throw new Error('KV_NOT_BOUND');
    const owner = getOwnerEmail(env);
    const clean = [];
    for (const raw of emails) {
        const email = normalizeEmail(raw);
        if (!isValidEmail(email)) throw new Error(`"${email || raw}" is not a valid email address.`);
        if (email === owner) throw new Error('The owner email is fixed and cannot be changed.');
        if (clean.includes(email)) throw new Error(`"${email}" is already in the list.`);
        clean.push(email);
    }
    if (clean.length > MAX_EXTRA_ADMINS) {
        throw new Error(`You can add at most ${MAX_EXTRA_ADMINS} additional admin emails.`);
    }
    await env.TDUSA_KV.put(ADMINS_KV_KEY, JSON.stringify(clean));
    return clean;
}

export async function createSessionToken(email, name, secret, ttlSeconds) {
    const now = Math.floor(Date.now() / 1000);
    const payload = {
        sub: normalizeEmail(email),
        name: String(name || '').slice(0, 120),
        iat: now,
        exp: now + ttlSeconds
    };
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
        if (key) {
            try { out[key] = decodeURIComponent(value); } catch { out[key] = value; }
        }
    });
    return out;
}

/**
 * Returns the session payload if the cookie is valid, unexpired, AND the email
 * is still authorized (so removing an admin revokes their session immediately).
 */
export async function getSession(request, env) {
    if (!env || !env.SESSION_SECRET) return null;
    const cookies = parseCookies(request);
    const token = cookies[COOKIE_NAME];
    if (!token) return null;
    const payload = await verifySessionToken(token, env.SESSION_SECRET);
    if (!payload) return null;
    if (!(await isAuthorizedEmail(payload.sub, env))) return null;
    return payload;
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

export function isLocalRequest(request) {
    try {
        const host = new URL(request.url).hostname.toLowerCase();
        return host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '[::1]';
    } catch {
        return false;
    }
}

/** Local-only fallback so development works without Google OAuth credentials. */
export function isDevLoginEnabled(request, env) {
    return !!(env && env.ALLOW_DEV_LOGIN === 'true' && isLocalRequest(request));
}

export function isLoginConfigured(request, env) {
    if (!env || !env.SESSION_SECRET) return false;
    return !!env.GOOGLE_CLIENT_ID || isDevLoginEnabled(request, env);
}

/**
 * Verify a Google ID token (credential from Google Identity Services) using
 * Google's tokeninfo endpoint. Returns { email, name, picture }.
 */
export async function verifyGoogleCredential(credential, env) {
    if (!env || !env.GOOGLE_CLIENT_ID) {
        throw new Error('Google login is not configured on the server yet.');
    }
    const token = String(credential || '');
    if (!token || token.length > 4096) {
        throw new Error('Invalid Google credential.');
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    let info;
    try {
        const res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(token)}`, {
            method: 'GET',
            headers: { Accept: 'application/json' },
            signal: controller.signal
        });
        if (!res.ok) {
            throw new Error('Google sign-in could not be verified. Please try again.');
        }
        info = await res.json();
    } catch (err) {
        if (err && err.name === 'AbortError') {
            throw new Error('Google verification timed out. Please try again.');
        }
        throw err;
    } finally {
        clearTimeout(timer);
    }

    if (info.aud !== env.GOOGLE_CLIENT_ID) {
        throw new Error('Google sign-in was issued for a different application.');
    }
    const issuer = String(info.iss || '');
    if (issuer !== 'accounts.google.com' && issuer !== 'https://accounts.google.com') {
        throw new Error('Invalid Google token issuer.');
    }
    const exp = parseInt(info.exp, 10);
    if (!exp || exp * 1000 <= Date.now()) {
        throw new Error('Your Google sign-in has expired. Please try again.');
    }
    const email = normalizeEmail(info.email);
    if (!isValidEmail(email)) {
        throw new Error('Google account did not provide an email address.');
    }
    if (!(info.email_verified === true || info.email_verified === 'true')) {
        throw new Error('Your Google email address is not verified.');
    }

    return {
        email,
        name: String(info.name || email.split('@')[0]).slice(0, 120),
        picture: typeof info.picture === 'string' ? info.picture : ''
    };
}
