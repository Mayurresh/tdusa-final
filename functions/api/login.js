import {
    json,
    verifyGoogleCredential,
    isAuthorizedEmail,
    createSessionToken,
    buildSessionCookie,
    isLoginConfigured,
    isDevLoginEnabled,
    isValidEmail,
    normalizeEmail,
    SESSION_TTL_SECONDS
} from './_auth.js';

export async function onRequestPost({ request, env }) {
    if (!isLoginConfigured(request, env)) {
        return json({ error: 'Admin login is not configured on the server yet.' }, 503);
    }

    let body;
    try {
        body = await request.json();
    } catch {
        return json({ error: 'Invalid request body.' }, 400);
    }

    let profile;
    if (body && body.credential) {
        try {
            profile = await verifyGoogleCredential(body.credential, env);
        } catch (err) {
            return json({ error: (err && err.message) || 'Google sign-in could not be verified.' }, 401);
        }
    } else if (isDevLoginEnabled(request, env) && body && body.email) {
        // Local development only (localhost + ALLOW_DEV_LOGIN=true).
        const email = normalizeEmail(body.email);
        if (!isValidEmail(email)) {
            return json({ error: 'Please enter a valid email address.' }, 400);
        }
        profile = { email, name: email.split('@')[0], picture: '' };
    } else {
        return json({ error: 'Missing Google credential. Please use "Continue with Google".' }, 400);
    }

    if (!(await isAuthorizedEmail(profile.email, env))) {
        return json(
            { error: 'This Google account is not authorized for admin access. Ask an existing admin to add your email.' },
            403
        );
    }

    const token = await createSessionToken(profile.email, profile.name, env.SESSION_SECRET, SESSION_TTL_SECONDS);
    const secure = new URL(request.url).protocol === 'https:';

    return json(
        {
            ok: true,
            user: {
                email: profile.email,
                name: profile.name,
                picture: profile.picture || ''
            },
            expiresIn: SESSION_TTL_SECONDS
        },
        200,
        { 'Set-Cookie': buildSessionCookie(token, SESSION_TTL_SECONDS, secure) }
    );
}
