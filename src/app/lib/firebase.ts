// src/lib/firebase.ts

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Gunakan environment variables yang Anda simpan di .env.local
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  // measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID, // Tidak digunakan di sini
};

// Pastikan environment variables diisi, jika tidak, aplikasi akan error
if (!firebaseConfig.apiKey) {
  console.error("Missing Firebase API Key. Check your .env.local file.");
}

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); // <-- INI YANG PENTING: mengekspor 'db'