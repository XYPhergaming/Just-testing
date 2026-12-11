'use strict';

module.exports = function corsx(req, res, next) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
};