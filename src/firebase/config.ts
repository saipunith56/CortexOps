// ============================================================
// FIREBASE CONFIGURATION
// ============================================================
// Replace the placeholder values below with YOUR Firebase
// project configuration from the Firebase Console:
// https://console.firebase.google.com/
//
// Steps:
//   1. Create a Firebase project
//   2. Enable Authentication (Google, Microsoft, Apple)
//   3. Create a Firestore database
//   4. Copy your config and paste it below
// ============================================================

export const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// NOTE: In this demo, Firebase is simulated.
// The app works fully without a real Firebase connection.
// When you add real Firebase credentials, uncomment the
// initialization code below and remove the simulation layer.

// import { initializeApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';
// import { getFirestore } from 'firebase/firestore';
//
// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const db = getFirestore(app);

export const isFirebaseConfigured = firebaseConfig.apiKey !== "YOUR_API_KEY_HERE";
