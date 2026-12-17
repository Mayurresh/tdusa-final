#!/usr/bin/env node
/**
 * Generate a PBKDF2 password hash for the Cloudflare Pages environment variable
 * ADMIN_PASSWORD_HASH.
 *
 * Usage:
 *   node scripts/hash-password.mjs "your-strong-password"
 */
import { webcrypto as crypto } from 'node:crypto';

const password = process.argv[2];
if (!password) {
    console.error('Usage: node scripts/hash-password.mjs "your-password"');
    process.exit(1);
}

const iterations = 100000;
const salt = crypto.getRandomValues(new Uint8Array(16));
const encoder = new TextEncoder();
const keyMaterial = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, keyMaterial, 256);
const toHex = bytes => Array.from(new Uint8Array(bytes)).map(b => b.toString(16).padStart(2, '0')).join('');

console.log(`pbkdf2_sha256$${iterations}$${toHex(salt)}$${toHex(bits)}`);
