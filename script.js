
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";
import {
  getAuth,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyC75_ifIrFM5erMB9IOINv1151v-Y8hoL4",
    authDomain: "yn-tech-portfolio.firebaseapp.com",
    projectId: "yn-tech-portfolio",
    storageBucket: "yn-tech-portfolio.firebasestorage.app",
    messagingSenderId: "858932790269",
    appId: "1:858932790269:web:ed7ba989ceb28f6b468f94",
    measurementId: "G-5JK6CFWX6C"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);