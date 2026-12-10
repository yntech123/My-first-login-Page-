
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
const auth = getAuth (app);

const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

// Signup
document.getElementById("signupBtn").onclick = async () => {
  try {
    await createUserWithEmailAndPassword(
      auth,
      email.value,
      password.value
    );
    message.innerText = "Signup Successful!";
  } catch (error) {
    message.innerText = error.code;
  }
};

// Login
document.getElementById("loginBtn").onclick = async () => {
  try {
    await signInWithEmailAndPassword(
      auth,
      email.value,
      password.value
    );
    message.innerText = "Login Successful!";
  } catch (error) {
    message.innerText = error.code;
  }
};

// Forgot Password
document.getElementById("forgotBtn").onclick = async () => {
  try {
    await sendPasswordResetEmail(auth, email.value);
    message.innerText = "Password reset email sent!";
  } catch (error) {
    message.innerText = error.code;
  }
};

// Logout
document.getElementById("logoutBtn").onclick = async () => {
  await signOut(auth);
  message.innerText = "Logout Successful!";
};
