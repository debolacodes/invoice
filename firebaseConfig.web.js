import { initializeApp } from 'firebase/app';
import { getAuth, browserLocalPersistence, setPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
// Note: This uses the keys from google-services.json. 
// For optimal Web support, you should register a Web App in Firebase Console and use those keys.
const firebaseConfig = {
    apiKey: "AIzaSyCcKk2eNrED1wI-qibJIgvwnnSsYbWXlTU",
    authDomain: "jaji-pos-terminal.firebaseapp.com",
    projectId: "jaji-pos-terminal",
    storageBucket: "jaji-pos-terminal.firebasestorage.app",
    messagingSenderId: "282851016114",
    appId: "1:282851016114:android:95adf6a24b34d1b66e38ab"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);

const db = getFirestore(app);

export { auth, db };
