import { json, getSession } from './_auth.js';

export async function onRequestGet({ request, env }) {
    const session = await getSession(request, env);
    if (!session) {
        return json({ authenticated: false, user: null });
    }
    return json({
        authenticated: true,
        user: {
            email: session.sub,
            name: env.ADMIN_NAME || 'TDUSA Admin'
        }
    });
}
