// firebase.js
const firebaseConfig = {
  apiKey: "AIzaSyBgRM1sc6yGICIJPNrsmo66g_xnI-xVLHQ",
  authDomain: "catering-reservation-cbfd0.firebaseapp.com",
  projectId: "catering-reservation-cbfd0",
  storageBucket: "catering-reservation-cbfd0.firebasestorage.app",
  messagingSenderId: "1055376025821",
  appId: "1:1055376025821:web:2d1042334d17891c2bd334"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();