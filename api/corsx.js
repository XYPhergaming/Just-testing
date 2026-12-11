'use strict';
module.exports = function corsx(req, res, next) {
    // এক্সট্রা রেসপন্স হেডার (প্রয়োজনে)
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
};