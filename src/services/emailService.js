import axios from 'axios';

const SERVICE_ID = 'service_j80x42j';
const TEMPLATE_ID = 'template_e9c4r48';
const PUBLIC_KEY = 'Bzg_ouabUpbUgDm7l';

export const sendApprovalEmail = async (order) => {
  try {
    const templateParams = {
      to_name: order.customerName,
      to_email: order.email,
      order_id: order.orderId,
      status: 'Script Approved',
      message: 'Your script has been approved and production has started.',
    };

    const response = await axios.post(
      'https://api.emailjs.com/api/v1.0/email/send',
      {
        service_id: SERVICE_ID,
        template_id: TEMPLATE_ID,
        user_id: PUBLIC_KEY,
        template_params: templateParams,
      },
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );
    return response.data;
  } catch (err) {
    console.error('sendApprovalEmail error:', err);
    throw err;
  }
};

export const sendStatusEmail = async (order, status, message) => {
  try {
    const templateParams = {
      to_name: order.customerName,
      to_email: order.email,
      order_id: order.orderId,
      status,
      message,
    };

    const response = await axios.post(
      'https://api.emailjs.com/api/v1.0/email/send',
      {
        service_id: SERVICE_ID,
        template_id: TEMPLATE_ID,
        user_id: PUBLIC_KEY,
        template_params: templateParams,
      },
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );
    return response.data;
  } catch (err) {
    console.error('sendStatusEmail error:', err);
    throw err;
  }
};
