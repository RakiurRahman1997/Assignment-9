// Firebase Configuration
// IMPORTANT: Replace these with your actual Firebase config values
// You can get these from Firebase Console > Project Settings > General > Your apps

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAs4L23rAleJpR5-fs_X8r7iy-uirzrVzE",
  authDomain: "greennest-f27a4.firebaseapp.com",
  projectId: "greennest-f27a4",
  storageBucket: "greennest-f27a4.firebasestorage.app",
  messagingSenderId: "1087609437508",
  appId: "1:1087609437508:web:4b590f85f34de4aa4b6b11",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export {
  auth,
  createUserWithEmailAndPassword,
  googleProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
};
