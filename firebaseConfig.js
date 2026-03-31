// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCoNRRLzYqP6j4Omm9q6FJuIlonsP09zUA",
  authDomain: "grafico-temperatura.firebaseapp.com",
  databaseURL: "https://grafico-temperatura-default-rtdb.firebaseio.com",
  projectId: "grafico-temperatura",
  storageBucket: "grafico-temperatura.firebasestorage.app",
  messagingSenderId: "67407566646",
  appId: "1:67407566646:web:ff731d08b120be09a54597",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };
