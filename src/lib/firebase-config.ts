// @ts-nocheck
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  "projectId": "studio-3451281957-ed286",
  "appId": "1:756624729089:web:c9febda5899c1fc9e2cc00",
  "apiKey": "AIzaSyAx2ijY0fCAfwQNrrTxr3yTr6_IbkavdVo",
  "authDomain": "studio-3451281957-ed286.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "756624729089"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
