'use strict';
const express = require('express');
const cors = require('../cors');
const corsx = require('../corsx');
const toolRoutes = require('./tool');
const chatRoutes = require('./chat');

const app = express();
app.disable('x-powered-by');

// Middlewares
app.use(cors);     // যাচাই করবে রিকোয়েস্ট কোথা থেকে আসছে
app.use(corsx);    // রেসপন্স পাঠাবে
app.use(express.json({ limit: '256kb' }));

// Routes
app.use('/api', toolRoutes);
app.use('/api', chatRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ success: true, data: { ok: true } }));

// 404 handler
app.use((req, res) => {
    res.status(404).json({ success: false, error: 'Not found' });
});

module.exports = app;