
import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider} from 'firebase/auth'


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_KEY,
  authDomain: "ai-agents-c1dfc.firebaseapp.com",
  projectId: "ai-agents-c1dfc",
  storageBucket: "ai-agents-c1dfc.firebasestorage.app",
  messagingSenderId: "806031395056",
  appId: "1:806031395056:web:fed60986eca15a3185da35"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth(app)
export const  google_provider=new GoogleAuthProvider()
