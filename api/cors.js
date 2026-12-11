'use strict';

module.exports = function cors(req, res, next) {
    // Allow all origins for now to fix the fetch error
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Max-Age', '86400');

    // Handle Preflight (OPTIONS) request properly
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    next();
};