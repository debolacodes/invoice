import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: Platform.select({
    ios: 'AIzaSyAB9gLx-fK4O5-XOgTd6KpSl8fQyGNdx0o',
    android: 'AIzaSyCcKk2eNrED1wI-qibJIgvwnnSsYbWXlTU',
    web: 'AIzaSyD_OuFW_IHAimCJ55KU3kMOymmKyEkR-C0',
    default: 'AIzaSyD_OuFW_IHAimCJ55KU3kMOymmKyEkR-C0',
  }),
  authDomain: "jaji-pos-terminal.firebaseapp.com",
  projectId: "jaji-pos-terminal",
  storageBucket: "jaji-pos-terminal.firebasestorage.app",
  messagingSenderId: "282851016114",
  appId: Platform.select({
    ios: '1:282851016114:ios:d1be2cfaed191f566e38ab',
    android: '1:282851016114:android:95adf6a24b34d1b66e38ab',
    web: '1:282851016114:web:7745c1f3d68339a76e38ab',
    default: '1:282851016114:web:7745c1f3d68339a76e38ab',
  }),
  measurementId: "G-CJR61CTP0T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth with persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

const db = getFirestore(app);

export { auth, db };
