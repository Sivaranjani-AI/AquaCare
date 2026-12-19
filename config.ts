import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD2Uu0t8KIrZcXT0X-CDIRCq9WruU9aEIM",
  authDomain: "aquacare-c0136.firebaseapp.com",
  projectId: "aquacare-c0136",
  storageBucket: "aquacare-c0136.firebasestorage.app",
  messagingSenderId: "601495437604",
  appId: "1:601495437604:web:1ae3670a0c82df76b5f3b1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);