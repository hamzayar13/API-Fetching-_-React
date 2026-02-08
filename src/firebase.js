import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyB-clbyB5jvs9XQirDxTIb-1WYI9goSQwM",
  authDomain: "react-firebase-auth-bd67d.firebaseapp.com",
  projectId: "react-firebase-auth-bd67d",
  storageBucket: "react-firebase-auth-bd67d.firebasestorage.app",
  messagingSenderId: "704541106185",
  appId: "1:704541106185:web:75c6e3addf4307a42c98d8",
  measurementId: "G-BJWLH66MD2",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
