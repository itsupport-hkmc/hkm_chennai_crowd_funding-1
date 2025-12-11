// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBmEhA9duSWUP6zJlffkwlvvJR9aTCO5BE",
    authDomain: "hkmc-campaign.firebaseapp.com",
    projectId: "hkmc-campaign",
    storageBucket: "hkmc-campaign.firebasestorage.app",
    messagingSenderId: "702503912164",
    appId: "1:702503912164:web:0e377470aba3031bdb62f1",
    measurementId: "G-8090VBTH7D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Setup invisible reCAPTCHA (needed for OTP)
export const setupRecaptcha = (phoneNumber) => {
    window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
            size: "invisible",
            callback: () => {
                console.log("reCAPTCHA verified");
            },
        }
    );
};
