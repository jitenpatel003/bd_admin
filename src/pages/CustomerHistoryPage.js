import React, { useEffect, useState } from 'react';
import { Box, Typography, Skeleton } from '@mui/material';
import { getOrdersByEmail } from '../services/firebaseService';
import OrderCard from '../components/OrderCard';

const CustomerHistoryPage = ({ email, currentOrderId, inline = false }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!email) {
      setLoading(false);
      return;
    }
    getOrdersByEmail(email).then((data) => {
      setOrders(data.filter((o) => o.id !== currentOrderId));
      setLoading(false);
    });
  }, [email, currentOrderId]);

  const content = (
    <>
      {loading ? (
        [1, 2].map((i) => (
          <Skeleton key={i} variant="rectangular" height={100} sx={{ borderRadius: '12px', mb: 1 }} />
        ))
      ) : orders.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No previous orders found for this customer.
        </Typography>
      ) : (
        orders.map((order) => <OrderCard key={order.id} order={order} />)
      )}
    </>
  );

  if (inline) return content;

  return (
    <Box sx={{ background: '#F8F9FC', minHeight: '100%', pb: 2 }}>
      <Box sx={{ background: '#fff', px: 2, py: 1.5, borderBottom: '1px solid #E5E7EB' }}>
        <Typography variant="h6" fontWeight={700}>
          Customer History
        </Typography>
        {email && (
          <Typography variant="caption" color="text.secondary">
            {email}
          </Typography>
        )}
      </Box>
      <Box sx={{ px: 2, pt: 2 }}>{content}</Box>
    </Box>
  );
};

export default CustomerHistoryPage;
