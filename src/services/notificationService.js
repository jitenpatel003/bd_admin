import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { getMessagingInstance } from '../firebase';
import { getToken, onMessage } from 'firebase/messaging';

const VAPID_KEY = process.env.REACT_APP_VAPID_KEY || '';

export const initNotifications = async () => {
  try {
    const messaging = await getMessagingInstance();
    if (!messaging) return null;

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return null;

    const token = await getToken(messaging, { vapidKey: VAPID_KEY });
    if (!VAPID_KEY) {
      console.warn('FCM VAPID key is missing. Set REACT_APP_VAPID_KEY in environment variables.');
    }
    if (token) {
      await setDoc(doc(db, 'admin_tokens', 'main'), {
        token,
        updatedAt: new Date().toISOString(),
      });
    }
    return token;
  } catch (err) {
    console.error('initNotifications error:', err);
    return null;
  }
};

export const onForegroundMessage = async (callback) => {
  try {
    const messaging = await getMessagingInstance();
    if (!messaging) return () => {};
    return onMessage(messaging, (payload) => {
      callback(payload);
    });
  } catch (err) {
    console.error('onForegroundMessage error:', err);
    return () => {};
  }
};
