import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Your web app's Firebase configuration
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

// Initialize Firebase Auth with persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

const db = getFirestore(app);

export { auth, db };
