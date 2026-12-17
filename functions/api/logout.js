import { json, buildClearCookie } from './_auth.js';

export async function onRequestPost({ request }) {
    const secure = new URL(request.url).protocol === 'https:';
    return json({ ok: true }, 200, { 'Set-Cookie': buildClearCookie(secure) });
}
