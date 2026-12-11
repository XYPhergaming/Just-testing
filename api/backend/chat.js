'use strict';

const express = require('express');
const router = express.Router();

router.post('/chat', (req, res) => {
    res.json({ success: true, message: 'Chat endpoint active' });
});

module.exports = router;