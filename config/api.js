'use strict';

const { db, firestore } = require('./firebase');
const { collection, getDocs, doc, getDoc, updateDoc, increment } = require('firebase/firestore');
const { ref, get } = require('firebase/database');

const SAFE_ID = /^[A-Za-z0-9_-]{1,128}$/;
const MAX_STRING = 500;
const MAX_HTML = 500000;
const KNOWN_CATEGORIES = ['All Tools', 'Finance Tools', 'PDF Tools', 'Image Tools', 'Converters', 'Generators', 'Utilities'];

let toolsCache = null;
let toolsCacheAt = 0;
let inflightToolsPromise = null;

function isValidId(id) { return typeof id === 'string' && SAFE_ID.test(id); }
function sanitizeString(s, max) { return typeof s !== 'string' ? '' : s.slice(0, max || MAX_STRING); }
function sanitizeHtml(html) { return typeof html !== 'string' ? '' : html.slice(0, MAX_HTML); }
function sanitizeUrl(url) {
    if (typeof url !== 'string') return '';
    const trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed.slice(0, 2000) : '';
}
function toNumber(v, fallback) { const n = Number(v); return Number.isFinite(n) ? n : (fallback || 0); }
function bool(v) { return v === true || v === 'true' || v === 1; }

async function loadToolsFromSources() {
    if (!firestore) throw new Error('Firestore not configured');

    const toolsPromise = getDocs(collection(firestore, 'tools'));
    const soonPromise = db
        ? get(ref(db, 'comingSoon')).catch(err => {
            console.warn('Failed to load comingSoon from RTDB', err);
            return null;
        })
        : Promise.resolve(null);

    const [toolsSnap, soonSnap] = await Promise.all([toolsPromise, soonPromise]);

    const toolsList = toolsSnap.docs.map(d => {
        const v = d.data();
        return {
            id: d.id,
            title: sanitizeString(v && v.title) || 'Untitled',
            category: sanitizeString(v && v.category) || 'Uncategorized',
            isNew: bool(v && v.isNew),
            isPopular: bool(v && v.isPopular),
            isComingSoon: false,
            views: toNumber(v && v.views, 0)
        };
    }).filter(t => isValidId(t.id));

    let comingSoonList = [];
    if (soonSnap) {
        const soonData = soonSnap.val() || {};
        comingSoonList = Object.entries(soonData)
            .filter(([id]) => isValidId(id))
            .map(([id, v]) => ({
                id,
                title: sanitizeString(v && v.title) || 'Untitled',
                category: sanitizeString(v && v.category) || 'Uncategorized',
                isNew: false,
                isPopular: false,
                isComingSoon: true,
                views: 0
            }));
    }

    return [...toolsList, ...comingSoonList];
}

async function fetchAllToolsRaw() {
    const cacheTtlMs = Math.max(0, Number(process.env.TOOLS_CACHE_MS) || 0);
    if (cacheTtlMs > 0 && toolsCache && (Date.now() - toolsCacheAt < cacheTtlMs)) {
        return toolsCache;
    }

    if (inflightToolsPromise) {
        return inflightToolsPromise;
    }

    inflightToolsPromise = loadToolsFromSources()
        .then(data => {
            if (cacheTtlMs > 0) {
                toolsCache = data;
                toolsCacheAt = Date.now();
            }
            inflightToolsPromise = null;
            return data;
        })
        .catch(err => {
            inflightToolsPromise = null;
            throw err;
        });

    return inflightToolsPromise;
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
            id: t.id,
            title: t.title,
            category: t.category,
            isNew: t.isNew,
            isPopular: t.isPopular,
            isComingSoon: t.isComingSoon,
            views: t.views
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
    if (!firestore) throw new Error('Firestore not configured');
    if (!isValidId(id)) return null;

    const docRef = doc(firestore, 'tools', id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) return null;
    const v = docSnap.data();

    return {
        id,
        title: sanitizeString(v.title) || 'Tool',
        category: sanitizeString(v.category) || 'Uncategorized',
        url: sanitizeUrl(v.url),
        htmlContent: sanitizeHtml(v.htmlContent)
    };
}

async function incrementView(id) {
    if (!firestore) return false;
    if (!isValidId(id)) return false;
    try {
        const docRef = doc(firestore, 'tools', id);
        await updateDoc(docRef, { views: increment(1) });
        return true;
    } catch (e) { return false; }
}

function getCategories() { return KNOWN_CATEGORIES.slice(); }

module.exports = { getToolsData, getToolById, incrementView, getCategories };