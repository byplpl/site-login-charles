import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getAuth }       from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDi-GMAGaLVdJXOTGOMUvUgrXQMKH1u4Dw",
  authDomain: "trabalho-de-charles.firebaseapp.com",
  projectId: "trabalho-de-charles",
  storageBucket: "trabalho-de-charles.firebasestorage.app",
  messagingSenderId: "597588486778",
  appId: "1:597588486778:web:6a55cd9eac88d4c106e9c3",
  measurementId: "G-VM28KNN9PG"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);