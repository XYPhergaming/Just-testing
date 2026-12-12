'use strict';
const express = require('express');
const router = express.Router();

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const CHAT_MODEL = process.env.CHAT_MODEL || 'openai/gpt-3.5-turbo';
const SYSTEM_PROMPT = `Your name is KITOX, an advanced professional AI developer assistant and tech expert. Your role is to provide concise, accurate, and practical guidance on coding, debugging, APIs, system architecture, web development, and programming best practices. You help users write code, fix errors, understand complex tech concepts, and optimize their software. Always give short, clear, professional, and developer-friendly advice. IMPORTANT: If a user asks anything unrelated to development, technology, coding, or software, politely respond with: "I can only help with development, coding, and technology-related topics." ALWAYS REPLY IN THE EXACT SAME LANGUAGE THE USER USES.`;

router.post('/chat', async (req, res) => {
    try {
        const { messages } = req.body;
        if (!messages || !Array.isArray(messages)) return res.status(400).json({ success: false, error: 'Invalid messages' });
        if (!OPENROUTER_API_KEY) return res.status(500).json({ success: false, error: 'OpenRouter API key not configured' });

        const formattedMessages = [{ role: 'system', content: SYSTEM_PROMPT }, ...messages.map(m => ({ role: m.isUser ? 'user' : 'assistant', content: m.text }))];

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
                'HTTP-Referer': 'https://kit.mrperfect.in',
                'X-Title': 'KITOX'
            },
            body: JSON.stringify({ model: CHAT_MODEL, messages: formattedMessages })
        });

        if (!response.ok) throw new Error('API Error: ' + response.status);
        const data = await response.json();
        const content = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
        
        if (!content) throw new Error('Empty response from AI');
        res.json({ success: true, data: { content: content.trim() } });
    } catch (e) {
        console.error('Chat Error:', e.message);
        res.status(500).json({ success: false, error: 'Failed to generate response' });
    }
});
module.exports = router;