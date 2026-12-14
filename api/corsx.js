'use strict';
const crypto = require('crypto');

function getAllowedOrigins() {
    return String(process.env.ALLOWED_ORIGIN || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean)
        .map(o => {
            try { return new URL(o).origin; } catch (_) { return ''; }
        })
        .filter(Boolean);
}

function safeEqual(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string') return false;
    const bufA = Buffer.from(a);
    const bufB = Buffer.from(b);
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
}

module.exports = function corsx(req, res, next) {
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const allowed = getAllowedOrigins();
    const expectedSecret = typeof process.env.PROXY_SECRET === 'string' ? process.env.PROXY_SECRET.trim() : '';

    if (allowed.length === 0 || !expectedSecret) {
        return res.status(500).json({ success: false, error: 'Security environment not configured' });
    }

    const incomingSecret = typeof req.headers['x-proxy-secret'] === 'string' ? req.headers['x-proxy-secret'].trim() : '';
    if (!safeEqual(incomingSecret, expectedSecret)) {
        return res.status(403).json({ success: false, error: 'Forbidden' });
    }

    const proxyOrigin = typeof req.headers['x-proxy-origin'] === 'string' ? req.headers['x-proxy-origin'].trim() : '';
    const rawOrigin = typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
    const checkOrigin = proxyOrigin || rawOrigin;

    if (!checkOrigin || !allowed.includes(checkOrigin)) {
        return res.status(403).json({ success: false, error: 'Origin not allowed' });
    }

    next();
};