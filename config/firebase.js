'use strict';

const admin = require('firebase-admin');

// আপনার চাওয়া Client SDK কনফিগ (ভবিষ্যতে Client-side বা REST API-তে কাজে লাগতে পারে)
const firebaseClientConfig = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID
};

let db = null;

try {
    // Admin SDK initialization (সার্ভার থেকে ডাটাবেস অ্যাক্সেস করতে এটি বাধ্যতামূলক)
    if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
        if (!admin.apps.length) {
            admin.initializeApp({
                credential: admin.credential.cert({
                    projectId: process.env.FIREBASE_PROJECT_ID,
                    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                    privateKey: String(process.env.FIREBASE_PRIVATE_KEY).replace(/\\n/g, '\n')
                }),
                databaseURL: process.env.FIREBASE_DATABASE_URL
            });
        }
        db = admin.database();
    } else {
        console.warn('[api] Firebase Admin credentials missing in env; API will return 500.');
    }
} catch (e) {
    console.error('[api] Firebase Admin init failed:', e.message);
    db = null;
}

module.exports = { admin, db, firebaseClientConfig };