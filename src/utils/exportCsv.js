const ORDER_FIELDS = [
  'orderId',
  'customerName',
  'email',
  'whatsapp',
  'instagram',
  'country',
  'countryCode',
  'orderDate',
  'videoLength',
  'deliverySpeed',
  'deadline',
  'status',
  'priority',
  'tags',
  'script',
  'videoUrl',
  'createdAt',
];

const escapeCell = (val) => {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

export const exportOrdersToCsv = (orders, filename = 'orders.csv') => {
  const header = ORDER_FIELDS.join(',');
  const rows = orders.map((order) => {
    return ORDER_FIELDS.map((field) => {
      let val = order[field];
      if (Array.isArray(val)) val = val.join('; ');
      if (val && typeof val === 'object' && val.toDate) val = val.toDate().toISOString();
      return escapeCell(val);
    }).join(',');
  });

  const csv = [header, ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
