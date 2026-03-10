const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

const db = admin.firestore();
const messaging = admin.messaging();

/**
 * Trigger 1: New order created - send FCM notification
 */
exports.onNewOrder = functions.firestore
  .document('orders/{orderId}')
  .onCreate(async (snap, context) => {
    const order = snap.data();
    const orderId = context.params.orderId;

    try {
      // Save alert to Firestore
      await db.collection('alerts').add({
        type: 'New Order',
        title: 'New Order Received',
        body: `${order.customerName} from ${order.country}`,
        orderId,
        read: false,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      // Get admin FCM tokens
      const tokenDoc = await db.collection('admin_tokens').doc('main').get();
      if (!tokenDoc.exists) return null;

      const { token } = tokenDoc.data();

      const message = {
        notification: {
          title: 'New Order Received',
          body: `${order.customerName} from ${order.country}`,
        },
        data: {
          orderId,
          type: 'New Order',
          click_action: 'FLUTTER_NOTIFICATION_CLICK',
        },
        token,
      };

      await messaging.send(message);
      console.log('New order notification sent for:', orderId);
    } catch (err) {
      console.error('onNewOrder error:', err);
    }

    return null;
  });

/**
 * Trigger 2: Daily deadline check at 9 AM
 */
exports.dailyDeadlineCheck = functions.pubsub
  .schedule('0 9 * * *')
  .timeZone('Asia/Kolkata')
  .onRun(async (context) => {
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    try {
      const tokenDoc = await db.collection('admin_tokens').doc('main').get();
      const token = tokenDoc.exists ? tokenDoc.data().token : null;

      // Check overdue orders
      const overdueSnap = await db
        .collection('orders')
        .where('deadline', '<', todayStr)
        .where('status', 'not-in', ['Completed', 'Draft'])
        .get();

      for (const doc of overdueSnap.docs) {
        const order = doc.data();
        await db.collection('alerts').add({
          type: 'Overdue',
          title: 'Order Overdue',
          body: `${order.customerName} - Order #${order.orderId} is overdue.`,
          orderId: doc.id,
          read: false,
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });
      }

      if (overdueSnap.size > 0 && token) {
        await messaging.send({
          notification: {
            title: 'Overdue Orders Alert',
            body: `${overdueSnap.size} order(s) are overdue!`,
          },
          data: { type: 'Overdue' },
          token,
        });
      }

      // Check orders due tomorrow
      const dueTomorrowSnap = await db
        .collection('orders')
        .where('deadline', '==', tomorrowStr)
        .where('status', 'not-in', ['Completed', 'Draft'])
        .get();

      for (const doc of dueTomorrowSnap.docs) {
        const order = doc.data();
        await db.collection('alerts').add({
          type: 'Deadline',
          title: 'Deadline Tomorrow',
          body: `${order.customerName} - Order #${order.orderId} is due tomorrow.`,
          orderId: doc.id,
          read: false,
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });
      }

      if (dueTomorrowSnap.size > 0 && token) {
        await messaging.send({
          notification: {
            title: 'Deadline Warning',
            body: `${dueTomorrowSnap.size} order(s) due tomorrow!`,
          },
          data: { type: 'Deadline' },
          token,
        });
      }

      console.log(`Daily check: ${overdueSnap.size} overdue, ${dueTomorrowSnap.size} due tomorrow.`);
    } catch (err) {
      console.error('dailyDeadlineCheck error:', err);
    }

    return null;
  });
