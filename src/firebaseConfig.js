import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBiNxSShIsgYqJtNc-Ww34AIf4yHkj5Pio",
  authDomain: "cinecolmenakj.firebaseapp.com",
  projectId: "cinecolmenakj",
  storageBucket: "cinecolmenakj.appspot.com",
  messagingSenderId: "26429288292",
  appId: "1:26429288292:web:d4d7f99d469ac48d10d471",
  measurementId: "G-0TGYMEBX3F"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
