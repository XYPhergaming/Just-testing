'use strict';
const express = require('express');
const router = express.Router();

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const CHAT_MODEL = process.env.CHAT_MODEL || 'openai/gpt-3.5-turbo';
const CHAT_FALLBACK_MODEL = process.env.CHAT_FALLBACK_MODEL || '';
const CHAT_MAX_TOKENS = Math.max(64, Number(process.env.CHAT_MAX_TOKENS) || 2048);
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQ = Math.max(1, Number(process.env.CHAT_RATE_LIMIT) || 30);
const rateLimitMap = new Map();

const SYSTEM_PROMPT = `Your name is KITOX, an advanced professional AI developer assistant and tech expert. Your role is to provide concise, accurate, and practical guidance on coding, debugging, APIs, system architecture, web development, and programming best practices. You help users write code, fix errors, understand complex tech concepts, and optimize their software. Always give short, clear, professional, and developer-friendly advice. IMPORTANT: If a user asks anything unrelated to development, technology, coding, or software, politely respond with: "I can only help with development, coding, and technology-related topics." ALWAYS REPLY IN THE EXACT SAME LANGUAGE THE USER USES.`;

function getClientIp(req) {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.length > 0) {
        return forwarded.split(',')[0].trim();
    }
    return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
    const now = Date.now();
    const entry = rateLimitMap.get(ip);
    if (!entry || now - entry.start > RATE_WINDOW_MS) {
        rateLimitMap.set(ip, { start: now, count: 1 });
        if (rateLimitMap.size > 1000) {
            for (const [k, v] of rateLimitMap) {
                if (now - v.start > RATE_WINDOW_MS) rateLimitMap.delete(k);
            }
        }
        return false;
    }
    entry.count += 1;
    return entry.count > RATE_MAX_REQ;
}

function extractContent(data) {
    const choice = data && data.choices && data.choices[0];
    if (!choice || !choice.message) return '';
    const msg = choice.message;

    if (typeof msg.content === 'string' && msg.content.trim()) {
        return msg.content.trim();
    }
    if (Array.isArray(msg.content)) {
        const joined = msg.content
            .map(part => (part && typeof part.text === 'string' ? part.text : ''))
            .join('')
            .trim();
        if (joined) return joined;
    }
    return '';
}

async function callOpenRouter(model, headers, formattedMessages, timeoutMs = 15000) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers,
            signal: controller.signal,
            body: JSON.stringify({
                model,
                max_tokens: CHAT_MAX_TOKENS,
                messages: formattedMessages
            })
        });

        if (!response.ok) {
            const errText = await response.text().catch(() => '');
            const err = new Error(`OpenRouter HTTP ${response.status}: ${errText.slice(0, 200)}`);
            err.status = response.status;
            throw err;
        }

        const data = await response.json();
        const content = extractContent(data);
        if (!content) {
            const err = new Error('Empty response from AI');
            err.status = 502;
            throw err;
        }
        return content;
    } finally {
        clearTimeout(timeout);
    }
}

router.post('/chat', async (req, res) => {
    try {
        const ip = getClientIp(req);
        if (isRateLimited(ip)) {
            return res.status(429).json({ success: false, error: 'Too many requests. Please wait a moment.' });
        }

        const { messages } = req.body || {};
        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ success: false, error: 'Invalid messages' });
        }
        if (!OPENROUTER_API_KEY) {
            return res.status(500).json({ success: false, error: 'OpenRouter API key not configured' });
        }

        const rawCleaned = messages
            .slice(-10)
            .map(m => {
                if (!m || typeof m !== 'object') return null;
                const role = (m.role === 'user' || m.isUser === true) ? 'user' : 'assistant';
                const raw = typeof m.content === 'string' ? m.content : (typeof m.text === 'string' ? m.text : '');
                const content = raw.trim().slice(0, 4000);
                return content ? { role, content } : null;
            })
            .filter(Boolean);

        const cleanedMessages = [];
        for (const msg of rawCleaned) {
            if (cleanedMessages.length === 0 && msg.role === 'assistant') continue;
            const prev = cleanedMessages[cleanedMessages.length - 1];
            if (prev && prev.role === msg.role) {
                prev.content += '\n' + msg.content;
            } else {
                cleanedMessages.push({ ...msg });
            }
        }

        if (cleanedMessages.length === 0) {
            return res.status(400).json({ success: false, error: 'Empty messages' });
        }

        const formattedMessages = [{ role: 'system', content: SYSTEM_PROMPT }, ...cleanedMessages];

        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
            'X-Title': process.env.APP_TITLE || 'KITOX'
        };
        const referer = process.env.SITE_URL || req.headers.origin;
        if (referer) headers['HTTP-Referer'] = referer;

        let content = '';
        try {
            content = await callOpenRouter(CHAT_MODEL, headers, formattedMessages, 15000);
        } catch (primaryErr) {
            console.error('Primary Chat Error:', primaryErr.message);

            if (primaryErr.status === 401 || primaryErr.status === 403) {
                throw primaryErr;
            }

            const retryable = !primaryErr.status || [400, 404, 408, 429, 500, 502, 503, 504].includes(primaryErr.status);
            if (!retryable) throw primaryErr;

            await new Promise(r => setTimeout(r, 400));
            const nextModel = CHAT_FALLBACK_MODEL || CHAT_MODEL;
            content = await callOpenRouter(nextModel, headers, formattedMessages, 15000);
        }

        res.json({ success: true, data: { content } });
    } catch (e) {
        console.error('Chat Error:', e.message);
        if (e.name === 'AbortError') {
            return res.status(504).json({ success: false, error: 'AI response timed out. Please try again.' });
        }
        if (e.status === 429) {
            return res.status(429).json({ success: false, error: 'AI server is busy. Please try again in a moment.' });
        }
        res.status(500).json({ success: false, error: 'Failed to generate response' });
    }
});

module.exports = router;