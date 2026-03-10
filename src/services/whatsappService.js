import axios from 'axios';

const API_KEY = 'ogFGNJt9vGzu';
const MOBILE = '919265802481';
const BASE_URL = 'https://api.textmebot.com/send.php';

export const sendWhatsAppMessage = async (to, message) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        recipient: to || MOBILE,
        apikey: API_KEY,
        message,
      },
    });
    return response.data;
  } catch (err) {
    console.error('sendWhatsAppMessage error:', err);
    throw err;
  }
};

export const notifyNewOrder = async (order) => {
  const message = `New Order Received!\nOrder: ${order.orderId}\nCustomer: ${order.customerName}\nCountry: ${order.country}\nDeadline: ${order.deadline}`;
  return sendWhatsAppMessage(MOBILE, message);
};

export const notifyStatusChange = async (order, newStatus) => {
  const message = `Order Update!\nOrder: ${order.orderId}\nCustomer: ${order.customerName}\nNew Status: ${newStatus}`;
  return sendWhatsAppMessage(MOBILE, message);
};
