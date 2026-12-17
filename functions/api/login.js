import {
    json,
    verifyCredentials,
    createSessionToken,
    buildSessionCookie,
    isConfigured
} from './_auth.js';

export async function onRequestPost({ request, env }) {
    if (!isConfigured(env)) {
        return json({ error: 'Admin login is not configured on the server yet.' }, 503);
    }

    let body;
    try {
        body = await request.json();
    } catch {
        return json({ error: 'Invalid request body.' }, 400);
    }

    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const remember = !!body.remember;

    if (!email || !password) {
        return json({ error: 'Please enter both email and password.' }, 400);
    }

    const valid = await verifyCredentials(email, password, env);
    if (!valid) {
        // Small delay to slow down brute-force attempts.
        await new Promise(resolve => setTimeout(resolve, 500));
        return json({ error: 'Invalid email or password.' }, 401);
    }

    const ttlSeconds = remember ? 30 * 24 * 60 * 60 : 12 * 60 * 60;
    const token = await createSessionToken(email, env.SESSION_SECRET, ttlSeconds);
    const secure = new URL(request.url).protocol === 'https:';

    return json(
        {
            ok: true,
            user: {
                email,
                name: env.ADMIN_NAME || 'TDUSA Admin'
            }
        },
        200,
        { 'Set-Cookie': buildSessionCookie(token, ttlSeconds, secure) }
    );
}
