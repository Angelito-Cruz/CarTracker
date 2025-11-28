// ✅ Correct imports
import { initializeApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";

// 🔹 Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCXkFCogA9gKB_tWP3t2WqBiWYVa6vUYvw",
  authDomain: "cartracker-78838.firebaseapp.com",
  databaseURL: "https://cartracker-78838-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "cartracker-78838",
  storageBucket: "cartracker-78838.firebasestorage.app",
  messagingSenderId: "753211516966",
  appId: "1:753211516966:web:f0ab4b1feaf11fa4eadee7",
};

// Only initialize Firebase if no app exists
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Realtime Database
export const db = getDatabase(app);
