import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA9IgqYmE10d7jDUaQeb84pHQmCD9uRwbk",
  authDomain: "chat-app-97e7f.firebaseapp.com",
  projectId: "chat-app-97e7f",
  storageBucket: "chat-app-97e7f.firebasestorage.app",
  messagingSenderId: "746873646523",
  appId: "1:746873646523:web:16d8b1bf1684beec28e89e",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // intialise the firebase auth
const db = getFirestore(app);

export { auth, db };
