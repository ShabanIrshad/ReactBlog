// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCA5058lJ05vi7fayClloVrZKxnXksTY-Q",
  authDomain: "reactblog-4e5f9.firebaseapp.com",
  projectId: "reactblog-4e5f9",
  storageBucket: "reactblog-4e5f9.firebasestorage.app",
  messagingSenderId: "372169085866",
  appId: "1:372169085866:web:2023791bfc91d3f539d1d3",
  measurementId: "G-P7NNV6QC2Q"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const db = getFirestore(app);