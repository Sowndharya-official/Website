// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
// We also import the specific backend service we want (e.g., Firestore Database)
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your web app's Firebase configuration
// (PASTE YOUR CONFIG FROM PHASE 1 HERE)
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAPYN5_QkmwZfFUIm-oDNeNSejPFs_yEZE",
  authDomain: "smilefoundation-backend.firebaseapp.com",
  projectId: "smilefoundation-backend",
  storageBucket: "smilefoundation-backend.firebasestorage.app",
  messagingSenderId: "252749649072",
  appId: "1:252749649072:web:b58f810788a543a550d775",
  measurementId: "G-ZHXXE00NF9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };