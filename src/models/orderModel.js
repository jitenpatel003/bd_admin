export const ORDER_STATUSES = [
  'Script Review',
  'Script Approved',
  'In Progress',
  'Preview Sent',
  'Completed',
  'Draft',
];

export const ORDER_PRIORITIES = ['Normal', 'High', 'VIP'];

export const DELIVERY_SPEEDS = ['Standard', 'Express', 'Rush'];

export const createOrderModel = (data = {}) => ({
  orderId: data.orderId || '',
  customerName: data.customerName || '',
  email: data.email || '',
  whatsapp: data.whatsapp || '',
  instagram: data.instagram || '',
  country: data.country || '',
  countryCode: data.countryCode || '',
  orderDate: data.orderDate || '',
  videoLength: data.videoLength || '',
  deliverySpeed: data.deliverySpeed || '',
  deadline: data.deadline || '',
  status: data.status || 'Script Review',
  priority: data.priority || 'Normal',
  tags: data.tags || [],
  script: data.script || '',
  videoUrl: data.videoUrl || '',
  createdAt: data.createdAt || null,
  notes: data.notes || [],
  timeline: data.timeline || [],
});
