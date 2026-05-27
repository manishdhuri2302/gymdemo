import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Check if we have valid Firebase config variables
export const isFirebaseEnabled = !!(
  import.meta.env.VITE_FIREBASE_API_KEY &&
  import.meta.env.VITE_FIREBASE_API_KEY !== 'YOUR_API_KEY' &&
  import.meta.env.VITE_FIREBASE_PROJECT_ID
);

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

let app = null;
let auth = null;
let db = null;
let storage = null;

if (isFirebaseEnabled) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);

    // Enable offline caching (multi-tab persistence)
    enableIndexedDbPersistence(db).catch((err) => {
      if (err.code === 'failed-precondition') {
        console.warn('Firestore persistence failed-precondition: Multiple tabs open.');
      } else if (err.code === 'unimplemented') {
        console.warn('Firestore persistence is unimplemented in this browser.');
      }
    });
    console.log("🔥 Firebase backend initialized successfully with offline support.");
  } catch (error) {
    console.error("❌ Firebase initialization failed. Falling back to local Mock Mode:", error);
  }
} else {
  console.log("⚡ Firebase credentials not detected. Running in Local Mock Mode (using LocalStorage). Populate .env to connect real Firebase!");
}

export { app, auth, db, storage };
export default firebaseConfig;
