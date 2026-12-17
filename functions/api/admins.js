import {
    json,
    getSession,
    getAuthorizedAdmins,
    saveExtraAdmins,
    MAX_EXTRA_ADMINS
} from './_auth.js';

function requireAuth(session) {
    if (!session) {
        return json({ error: 'Not authenticated.' }, 401);
    }
    return null;
}

function requireKv(env) {
    if (!env || !env.TDUSA_KV) {
        return json({ error: 'Content storage (KV) is not configured on the server.' }, 503);
    }
    return null;
}

export async function onRequestGet({ request, env }) {
    const session = await getSession(request, env);
    const denied = requireAuth(session);
    if (denied) return denied;

    const { owner, extras } = await getAuthorizedAdmins(env);
    return json({
        owner,
        admins: extras,
        max: MAX_EXTRA_ADMINS,
        canEdit: true
    });
}

export async function onRequestPut({ request, env }) {
    const session = await getSession(request, env);
    const denied = requireAuth(session);
    if (denied) return denied;

    const noKv = requireKv(env);
    if (noKv) return noKv;

    let body;
    try {
        body = await request.json();
    } catch {
        return json({ error: 'Invalid JSON body.' }, 400);
    }

    if (!body || !Array.isArray(body.admins)) {
        return json({ error: 'Expected an "admins" array of email addresses.' }, 400);
    }

    let clean;
    try {
        clean = await saveExtraAdmins(env, body.admins);
    } catch (err) {
        if (err && err.message === 'KV_NOT_BOUND') {
            return json({ error: 'Content storage (KV) is not configured on the server.' }, 503);
        }
        return json({ error: (err && err.message) || 'Failed to update admin access.' }, 400);
    }

    const { owner } = await getAuthorizedAdmins(env);
    return json({
        ok: true,
        owner,
        admins: clean,
        max: MAX_EXTRA_ADMINS,
        canEdit: true
    });
}

export async function onRequestPost(ctx) {
    return onRequestPut(ctx);
}
