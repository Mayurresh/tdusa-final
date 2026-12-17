import { json, getSession, ALLOWED_KEYS } from './_auth.js';

const PREFIX = 'data:';
const MAX_VALUE_BYTES = 20 * 1024 * 1024; // stay well under Cloudflare KV's 25 MiB limit

async function readAll(kv) {
    const data = {};
    let cursor;
    do {
        const options = { prefix: PREFIX };
        if (cursor) options.cursor = cursor;
        const list = await kv.list(options);
        for (const key of list.keys) {
            const raw = await kv.get(key.name, 'json');
            if (raw && typeof raw === 'object' && 'value' in raw) {
                data[key.name.slice(PREFIX.length)] = raw.value;
            }
        }
        cursor = list.list_complete ? undefined : list.cursor;
    } while (cursor);
    return data;
}

export async function onRequestGet({ env }) {
    if (!env.TDUSA_KV) {
        // KV not bound yet: tell the client to fall back to static JSON files.
        return json({ data: {}, kv: false });
    }
    try {
        const data = await readAll(env.TDUSA_KV);
        return json({ data, kv: true });
    } catch (err) {
        return json({ data: {}, kv: false, error: 'Failed to read content store.' }, 500);
    }
}

export async function onRequestPut({ request, env }) {
    if (!env.TDUSA_KV) {
        return json({ error: 'Content storage (KV) is not configured on the server.' }, 503);
    }

    const session = await getSession(request, env);
    if (!session) {
        return json({ error: 'Not authenticated.' }, 401);
    }

    let body;
    try {
        body = await request.json();
    } catch {
        return json({ error: 'Invalid JSON body.' }, 400);
    }

    const key = String(body.key || '');
    if (!ALLOWED_KEYS.includes(key)) {
        return json({ error: 'Unknown content key.' }, 400);
    }
    if (!('value' in body)) {
        return json({ error: 'Missing value.' }, 400);
    }

    const payload = JSON.stringify({ value: body.value, updatedAt: new Date().toISOString() });
    if (new TextEncoder().encode(payload).length > MAX_VALUE_BYTES) {
        return json({ error: 'This content is too large to store (max 20 MB). Try smaller images.' }, 413);
    }

    try {
        await env.TDUSA_KV.put(PREFIX + key, payload);
    } catch (err) {
        return json({ error: 'Failed to save content.' }, 500);
    }

    return json({ ok: true, key, updatedAt: new Date().toISOString() });
}

export async function onRequestPost(ctx) {
    return onRequestPut(ctx);
}
