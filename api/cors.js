'use strict';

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

module.exports = function cors(req, res, next) {
    const allowed = getAllowedOrigins();
    const reqOrigin = typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';

    if (reqOrigin && allowed.includes(reqOrigin)) {
        res.setHeader('Access-Control-Allow-Origin', reqOrigin);
        res.setHeader('Vary', 'Origin');
    }

    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Cache-Control, Pragma, X-Proxy-Secret, X-Proxy-Origin');
    res.setHeader('Access-Control-Max-Age', '86400');

    if (req.method === 'OPTIONS') {
        if (reqOrigin && !allowed.includes(reqOrigin)) {
            return res.status(403).json({ success: false, error: 'Forbidden' });
        }
        return res.status(200).end();
    }
    next();
};