import { json, getSession, isLoginConfigured, isDevLoginEnabled } from './_auth.js';

export async function onRequestGet({ request, env }) {
    const session = await getSession(request, env);
    const config = {
        googleClientId: (env && env.GOOGLE_CLIENT_ID) || '',
        devLogin: isDevLoginEnabled(request, env),
        configured: isLoginConfigured(request, env)
    };

    if (!session) {
        return json({ authenticated: false, user: null, ...config });
    }

    return json({
        authenticated: true,
        user: {
            email: session.sub,
            name: session.name || session.sub
        },
        expiresAt: session.exp * 1000,
        ...config
    });
}
