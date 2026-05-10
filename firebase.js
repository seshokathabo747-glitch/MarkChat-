import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";

import {
  getDatabase,
  ref,
  push,
  onValue
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDIWH5Iyx5CxBtBYP1UATrogjbc42TuI",
  
  authDomain: "markchat-a7c8c.firebaseapp.com",
  
  databaseURL: "https://markchat-a7c8c-default-rtdb.europe-west1.firebasedatabase.app",
  
  projectId: "markchat-a7c8c",
  
  storageBucket: "markchat-a7c8c.firebasestorage.app",
  
  messagingSenderId: "615689467572",
  
  appId: "1:615689467572:web:ec7de8db0992cd11b709e1",
  
  measurementId: "G-3CTTNK0PER"
};

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

export { db, ref, push, onValue };