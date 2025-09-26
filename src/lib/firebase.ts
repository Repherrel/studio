
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyC3qc9Ycj2fwiMYn6UmfmKDUgOnSOxjEW8",
  authDomain: "studio-1200941747-94296.firebaseapp.com",
  projectId: "studio-1200941747-94296",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: "223529611133",
  appId: "1:223529611133:web:c12ded6001e83cc26be614",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Check if all config values are provided
if (!firebaseConfig.apiKey || !firebaseConfig.authDomain || !firebaseConfig.projectId) {
  console.error(
    'Firebase config is not set. Please make sure you have set the environment variables in your .env.local file'
  );
}


export { app, auth, db, storage };
