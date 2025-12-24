// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAdy6PMhqnNr7dUTz33b5IdsjYvuheLLKM",
  authDomain: "grocerystore-f9f89.firebaseapp.com",
  projectId: "grocerystore-f9f89",
  storageBucket: "grocerystore-f9f89.firebasestorage.app",
  messagingSenderId: "714065227098",
  appId: "1:714065227098:web:3029725d082ed678e15763",
  measurementId: "G-2NFHXJ24N4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);