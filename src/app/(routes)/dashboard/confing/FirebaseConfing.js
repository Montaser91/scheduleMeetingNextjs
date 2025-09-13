// src/dashboard/config/FirebaseConfig.js
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "meating123-93906.firebaseapp.com",
  projectId: "meating123-93906",
  storageBucket: "meating123-93906.firebasestorage.app",
  messagingSenderId: "879880622397",
  appId: "1:879880622397:web:2dee8b8dd2d323aacc3554",
};

export const app = initializeApp(firebaseConfig);
