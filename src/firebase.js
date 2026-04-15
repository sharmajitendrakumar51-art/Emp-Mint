import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBnEQDqyzq4PkVb2dqSZo4kuMDN8LQoolg",
  authDomain: "emp-mint.firebaseapp.com",
  projectId: "emp-mint",
  storageBucket: "emp-mint.firebasestorage.app",
  messagingSenderId: "678123696701",
  appId: "1:678123696701:web:2f11b89e82ff5135c73054",
  measurementId: "G-7ST3BW119B"
};

const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export const auth = getAuth(app);
export const db = getFirestore(app);
export { analytics };