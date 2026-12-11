'use strict';

const { db } = require('./firebase');
const { ref, get, runTransaction } = require('firebase/database');

const SAFE_ID = /^[A-Za-z0-9_-]{1,128}$/;
const MAX_STRING = 500;
const MAX_HTML = 500000;
const KNOWN_CATEGORIES = ['All Tools','Finance Tools','PDF Tools','Image Tools','Converters','Generators','Utilities'];

function isValidId(id) { return typeof id === 'string' && SAFE_ID.test(id); }
function sanitizeString(s, max) { return typeof s !== 'string' ? '' : s.slice(0, max || MAX_STRING); }
function sanitizeHtml(html) { return typeof html !== 'string' ? '' : html.slice(0, MAX_HTML); }
function toNumber(v, fallback) { const n = Number(v); return Number.isFinite(n) ? n : (fallback || 0); }
function bool(v) { return v === true || v === 'true' || v === 1; }

function ensureDb() {
    if (!db) throw new Error('Database not configured');
}

async function fetchAllToolsRaw() {
    ensureDb();
    const snap = await get(ref(db, 'tools'));
    const data = snap.val() || {};
    return Object.entries(data)
        .filter(([id]) => isValidId(id))
        .map(([id, v]) => ({
            id,
            title: sanitizeString(v && v.title) || 'Untitled',
            category: sanitizeString(v && v.category) || 'Uncategorized',
            isNew: bool(v && v.isNew),
            isPopular: bool(v && v.isPopular),
            isComingSoon: bool(v && v.isComingSoon),
            views: toNumber(v && v.views, 0)
        }));
}

function rankPopular(tools) {
    const manual = tools.filter(t => t.isPopular && !t.isComingSoon);
    const organic = tools.filter(t => !t.isPopular && !t.isComingSoon).sort((a, b) => b.views - a.views);
    return [...manual, ...organic].slice(0, 10);
}

function applyFilters(tools, { category, search }) {
    const term = String(search || '').trim().toLowerCase();
    const cat = String(category || '').trim();
    return tools.filter(t => {
        if (cat && cat !== 'All Tools' && t.category !== cat) return false;
        if (term && !(t.title || '').toLowerCase().includes(term)) return false;
        return true;
    });
}

async function getToolsData({ category, search }) {
    const all = await fetchAllToolsRaw();
    const filtered = applyFilters(all, { category, search });

    return {
        tools: all.map(t => ({
            id: t.id, title: t.title, category: t.category,
            isNew: t.isNew, isPopular: t.isPopular, isComingSoon: t.isComingSoon, views: t.views
        })),
        sections: {
            new: filtered.filter(t => t.isNew && !t.isComingSoon),
            popular: rankPopular(filtered),
            all: filtered.filter(t => !t.isComingSoon),
            comingSoon: filtered.filter(t => t.isComingSoon)
        },
        categories: [...new Set([...KNOWN_CATEGORIES, ...all.map(t => t.category)])]
    };
}

async function getToolById(id) {
    ensureDb();
    if (!isValidId(id)) return null;
    const snap = await get(ref(db, 'tools/' + id));
    const v = snap.val();
    if (!v) return null;
    if (bool(v.isComingSoon)) return null;
    return {
        id, title: sanitizeString(v.title) || 'Tool',
        category: sanitizeString(v.category) || 'Uncategorized',
        htmlContent: sanitizeHtml(v.htmlContent)
    };
}

async function incrementView(id) {
    ensureDb();
    if (!isValidId(id)) return false;
    try {
        const viewsRef = ref(db, 'tools/' + id + '/views');
        await runTransaction(viewsRef, (currentValue) => {
            return toNumber(currentValue, 0) + 1;
        });
        return true;
    } catch (e) { return false; }
}

function getCategories() { return KNOWN_CATEGORIES.slice(); }

module.exports = { getToolsData, getToolById, incrementView, getCategories };