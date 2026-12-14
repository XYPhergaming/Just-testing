'use strict';
const express = require('express');
const router = express.Router();
const { getToolsData, getToolById, incrementView, getCategories } = require('../_config/config');

router.get('/tools', async (req, res) => {
    try {
        const data = await getToolsData({ category: req.query.category, search: req.query.search });
        res.setHeader('Cache-Control', 'no-store');
        res.json({ success: true, data });
    } catch (e) {
        console.error(e);
        res.status(500).json({ success: false, error: 'Failed to load tools' });
    }
});

router.get('/tools/:id', async (req, res) => {
    try {
        const tool = await getToolById(req.params.id);
        if (!tool) return res.status(404).json({ success: false, error: 'Not found' });
        res.setHeader('Cache-Control', 'no-store');
        res.json({ success: true, data: tool });
    } catch (e) {
        res.status(500).json({ success: false, error: 'Failed to load tool' });
    }
});

router.post('/tools/:id/view', async (req, res) => {
    try {
        const ok = await incrementView(req.params.id);
        if (!ok) return res.status(400).json({ success: false, error: 'Invalid id' });
        res.json({ success: true });
    } catch (e) {
        res.status(500).json({ success: false, error: 'Failed' });
    }
});

router.get('/categories', (req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.json({ success: true, data: getCategories() });
});

module.exports = router;