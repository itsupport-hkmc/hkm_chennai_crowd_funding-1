// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// ✅ Replace with your actual Firebase project credentials
const firebaseConfig = {
    apiKey: "AIzaSyBmEhA9duSWUP6zJlffkwlvvJR9aTCO5BE",
    authDomain: "hkmc-campaign.firebaseapp.com",
    projectId: "hkmc-campaign",
    storageBucket: "hkmc-campaign.firebasestorage.app",
    messagingSenderId: "702503912164",
    appId: "1:702503912164:web:0e377470aba3031bdb62f1",
    measurementId: "G-8090VBTH7D"
}

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Setup Google provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
    prompt: "select_account",
});

// Helper functions
export const signInWithGoogle = () => signInWithPopup(auth, googleProvider);
export const logout = () => signOut(auth);
