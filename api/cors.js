'use strict';
module.exports = function cors(req, res, next) {
    // আপনি চাইলে এখানে ডোমেইন চেক করতে পারেন
    const allowedOrigins = ['https://kit.mrperfect.in', 'http://localhost:3000'];
    const origin = req.headers.origin;
    if (allowedOrigins.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    } else {
        res.setHeader('Access-Control-Allow-Origin', '*'); // ডেভেলপমেন্টের জন্য
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') return res.status(204).end();
    next();
};