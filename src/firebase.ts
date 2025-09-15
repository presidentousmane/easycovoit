import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCAcLjXTBPcU174r5akEqSvS-TolmM2CDg",
  authDomain: "easycovoit-24b1f.firebaseapp.com",
  projectId: "easycovoit-24b1f",
  storageBucket: "easycovoit-24b1f.appspot.com", // ✅ Correction ici
  messagingSenderId: "718874268714",
  appId: "1:718874268714:web:1df72fe2fd26257ec31f53",
  measurementId: "G-EXG7YSD324"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app); 
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, googleProvider };
export const storage = getStorage(app);
