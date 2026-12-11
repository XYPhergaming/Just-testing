'use strict';

const express = require('express');
const cors = require('../cors');
const corsx = require('../corsx');
const toolRoutes = require('./tool');
const chatRoutes = require('./chat');

const app = express();
app.disable('x-powered-by');

app.use(cors);
app.use(corsx);
app.use(express.json({ limit: '256kb' }));

app.use('/api', toolRoutes);
app.use('/api', chatRoutes);

app.use((req, res) => {
    res.status(404).json({ success: false, error: 'Not found' });
});

module.exports = app;