'use strict';

const { initializeApp } = require('firebase/app');
const { getFirestore } = require('firebase/firestore');
const { getDatabase } = require('firebase/database');

const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID,
    databaseURL: process.env.FIREBASE_DATABASE_URL
};

let app = null;
let db = null;        // Realtime Database
let firestore = null; // Firestore

try {
    if (firebaseConfig.apiKey && firebaseConfig.projectId) {
        app = initializeApp(firebaseConfig);
        db = getDatabase(app);
        firestore = getFirestore(app);
    } else {
        console.warn('[api] Firebase config missing in env.');
    }
} catch (e) {
    console.error('[api] Firebase init failed:', e.message);
    db = null;
    firestore = null;
}

module.exports = { app, db, firestore };
