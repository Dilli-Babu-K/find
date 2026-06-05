// frontend/js/firebase.js
// ============================================================
//  FindMate – Firebase Configuration & Auth Setup
//
//  SETUP REQUIRED:
//  ───────────────
//  1. Go to Firebase Console → Project Settings → Your apps → Web app
//  2. Copy your firebaseConfig object
//  3. Replace the placeholder values below with your real credentials
//
//  NOTE: Firebase client-side API keys are NOT secret — they identify
//  your project to Firebase services. Access control is handled via
//  Firebase Security Rules and authorised domains in the Console.
//
//  Firebase version: 10.12.2
// ============================================================

import { initializeApp }
  from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
}
  from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

// ─────────────────────────────────────────────────────────────
//  FIREBASE PROJECT CONFIGURATION
//  Replace each value with your real Firebase project credentials.
//  See .env.example for the list of values you need to collect.
// ─────────────────────────────────────────────────────────────
const firebaseConfig = {
  apiKey:            'YOUR_API_KEY',            // FIREBASE_API_KEY
  authDomain:        'YOUR_PROJECT_ID.firebaseapp.com', // FIREBASE_AUTH_DOMAIN
  projectId:         'YOUR_PROJECT_ID',         // FIREBASE_PROJECT_ID
  storageBucket:     'YOUR_PROJECT_ID.appspot.com',     // FIREBASE_STORAGE_BUCKET
  messagingSenderId: 'YOUR_SENDER_ID',          // FIREBASE_MESSAGING_SENDER_ID
  appId:             'YOUR_APP_ID',             // FIREBASE_APP_ID
};

// ── Initialise Firebase ────────────────────────────────────
const app      = initializeApp(firebaseConfig);
const auth     = getAuth(app);
const provider = new GoogleAuthProvider();

// Always show account-chooser popup, even with one signed-in account
provider.setCustomParameters({ prompt: 'select_account' });

export { auth, provider, signInWithPopup };
