// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // <-- OVO SMO DODALI

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBQOzba4F4PE0zohJJMeNztbMm5uClS2Nw",
  authDomain: "barber-booking-53a4b.firebaseapp.com",
  projectId: "barber-booking-53a4b",
  storageBucket: "barber-booking-53a4b.firebasestorage.app",
  messagingSenderId: "702566029575",
  appId: "1:702566029575:web:ce3a9138381a510817cda2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Inicijalizujemo Firestore bazu i eksportujemo je da bi je koristili u drugim fajlovima
export const db = getFirestore(app); // <-- I OVO SMO DODALI
