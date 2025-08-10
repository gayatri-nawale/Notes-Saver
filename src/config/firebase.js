
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyDZQF2HChWc4p7ZdFxm3awjODYk-v6lvFI",
  authDomain: "crud-contact-99a07.firebaseapp.com",
  projectId: "crud-contact-99a07",
  storageBucket: "crud-contact-99a07.firebasestorage.app",
  messagingSenderId: "364936827279",
  appId: "1:364936827279:web:5154ddca75c34d2c177bfa"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db= getFirestore(app)