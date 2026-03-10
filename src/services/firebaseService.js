import {
  collection,
  doc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
  arrayUnion,
} from 'firebase/firestore';
import { db } from '../firebase';

const ORDERS_COLLECTION = 'orders';

export const getDashboardOrders = (callback) => {
  const q = query(
    collection(db, ORDERS_COLLECTION),
    where('status', 'in', ['Script Approved', 'In Progress', 'Preview Sent']),
    orderBy('deadline', 'asc')
  );
  return onSnapshot(q, (snapshot) => {
    const orders = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(orders);
  });
};

export const getAllOrders = async (lastDoc = null, filters = {}) => {
  let q = query(
    collection(db, ORDERS_COLLECTION),
    orderBy('createdAt', 'desc'),
    limit(20)
  );

  if (lastDoc) {
    q = query(
      collection(db, ORDERS_COLLECTION),
      orderBy('createdAt', 'desc'),
      startAfter(lastDoc),
      limit(20)
    );
  }

  try {
    const snapshot = await getDocs(q);
    const orders = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    const lastVisible = snapshot.docs[snapshot.docs.length - 1] || null;
    return { orders, lastVisible };
  } catch (err) {
    console.error('getAllOrders error:', err);
    return { orders: [], lastVisible: null };
  }
};

export const getDraftOrders = async () => {
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where('status', '==', 'Draft'),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error('getDraftOrders error:', err);
    return [];
  }
};

export const getOrderById = async (id) => {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (err) {
    console.error('getOrderById error:', err);
    return null;
  }
};

export const getOrdersByEmail = async (email) => {
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where('email', '==', email),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error('getOrdersByEmail error:', err);
    return [];
  }
};

export const getOrdersByDeadlineDate = async (dateStr) => {
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where('deadline', '==', dateStr)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error('getOrdersByDeadlineDate error:', err);
    return [];
  }
};

export const updateOrderStatus = async (id, status) => {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, id);
    await updateDoc(docRef, { status });
    return true;
  } catch (err) {
    console.error('updateOrderStatus error:', err);
    throw err;
  }
};

export const addAdminNote = async (id, note) => {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, id);
    await updateDoc(docRef, {
      notes: arrayUnion({ text: note, createdAt: new Date().toISOString() }),
    });
    return true;
  } catch (err) {
    console.error('addAdminNote error:', err);
    throw err;
  }
};

export const addTimelineEvent = async (id, event) => {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, id);
    await updateDoc(docRef, {
      timeline: arrayUnion({ ...event, createdAt: new Date().toISOString() }),
    });
    return true;
  } catch (err) {
    console.error('addTimelineEvent error:', err);
    throw err;
  }
};

export const moveOrderToDraft = async (id) => {
  try {
    await updateOrderStatus(id, 'Draft');
    return true;
  } catch (err) {
    console.error('moveOrderToDraft error:', err);
    throw err;
  }
};

export const restoreOrderFromDraft = async (id) => {
  try {
    await updateOrderStatus(id, 'Script Review');
    return true;
  } catch (err) {
    console.error('restoreOrderFromDraft error:', err);
    throw err;
  }
};

export const deleteOrder = async (id) => {
  try {
    await deleteDoc(doc(db, ORDERS_COLLECTION, id));
    return true;
  } catch (err) {
    console.error('deleteOrder error:', err);
    throw err;
  }
};

export const getDashboardStats = async () => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const allSnapshot = await getDocs(collection(db, ORDERS_COLLECTION));
    const all = allSnapshot.docs.map((d) => ({ id: d.id, ...d.data() }));

    const active = all.filter((o) =>
      ['Script Approved', 'In Progress', 'Preview Sent'].includes(o.status)
    );
    const urgent = all.filter((o) => o.priority === 'VIP' || o.priority === 'High');
    const dueToday = all.filter((o) => o.deadline === today);
    const overdue = all.filter(
      (o) => o.deadline && o.deadline < today && o.status !== 'Completed' && o.status !== 'Draft'
    );

    return {
      activeOrders: active.length,
      urgentOrders: urgent.length,
      dueToday: dueToday.length,
      overdueOrders: overdue.length,
    };
  } catch (err) {
    console.error('getDashboardStats error:', err);
    return { activeOrders: 0, urgentOrders: 0, dueToday: 0, overdueOrders: 0 };
  }
};

export const bulkUpdateStatus = async (ids, status) => {
  try {
    await Promise.all(ids.map((id) => updateOrderStatus(id, status)));
    return true;
  } catch (err) {
    console.error('bulkUpdateStatus error:', err);
    throw err;
  }
};

export const bulkDeleteOrders = async (ids) => {
  try {
    await Promise.all(ids.map((id) => deleteOrder(id)));
    return true;
  } catch (err) {
    console.error('bulkDeleteOrders error:', err);
    throw err;
  }
};

export const getAlertsHistory = (callback) => {
  const q = query(
    collection(db, 'alerts'),
    orderBy('createdAt', 'desc'),
    limit(50)
  );
  return onSnapshot(q, (snapshot) => {
    const alerts = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(alerts);
  });
};

export const markAlertRead = async (id) => {
  try {
    await updateDoc(doc(db, 'alerts', id), { read: true });
  } catch (err) {
    console.error('markAlertRead error:', err);
  }
};

export const addOrder = async (orderData) => {
  try {
    const docRef = await addDoc(collection(db, ORDERS_COLLECTION), {
      ...orderData,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (err) {
    console.error('addOrder error:', err);
    throw err;
  }
};
