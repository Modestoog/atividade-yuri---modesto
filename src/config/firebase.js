import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD0ReWY--J1UcF0DUWKjxB06dcjJX3Qr8Q",
  authDomain: "atividade-ads.firebaseapp.com",
  projectId: "atividade-ads",
  storageBucket: "atividade-ads.firebasestorage.app",
  messagingSenderId: "843488488148",
  appId: "1:843488488148:web:71579bd2b5595cb4f86941",
  measurementId: "G-B38L82B8DB"
};

// inicialização do firebase
const app = initializeApp(firebaseConfig);

export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
