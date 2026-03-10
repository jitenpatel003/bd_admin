import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getMessaging, isSupported } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyAMraMkxkVwozFhUNDXtWH83WkMnqWK4XI",
  authDomain: "bubu-dudu-admin-panel.firebaseapp.com",
  projectId: "bubu-dudu-admin-panel",
  storageBucket: "bubu-dudu-admin-panel.firebasestorage.app",
  messagingSenderId: "781488307737",
  appId: "1:781488307737:web:247c5cfcd08d12111f3488",
  measurementId: "G-PGT3KG2QVB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

let messaging = null;
export const getMessagingInstance = async () => {
  if (messaging) return messaging;
  const supported = await isSupported();
  if (supported) {
    messaging = getMessaging(app);
  }
  return messaging;
};

export default app;
