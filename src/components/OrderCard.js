import React from 'react';
import { Card, CardActionArea, CardContent, Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import DeadlineBadge from './DeadlineBadge';

const FLAG_API = 'https://flagcdn.com/24x18';

const OrderCard = ({ order }) => {
  const navigate = useNavigate();

  const handleClick = () => navigate(`/orders/${order.id}`);

  return (
    <Card
      sx={{
        mb: 1.5,
        borderRadius: '12px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        background: '#fff',
      }}
    >
      <CardActionArea onClick={handleClick}>
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
            <Typography variant="caption" fontWeight={700} color="text.secondary">
              #{order.orderId}
            </Typography>
            <PriorityBadge priority={order.priority} />
          </Box>

          <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 0.5 }}>
            {order.customerName}
          </Typography>

          <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
            {order.countryCode && (
              <img
                src={`${FLAG_API}/${order.countryCode.toLowerCase()}.png`}
                alt={order.country}
                style={{ width: 18, height: 13, borderRadius: 2 }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            )}
            <Typography variant="body2" color="text.secondary">
              {order.country}
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <Typography variant="body2" color="text.secondary">
              {order.videoLength}
            </Typography>
            {order.videoLength && order.deliverySpeed && (
              <Typography variant="body2" color="text.secondary">•</Typography>
            )}
            <Typography variant="body2" color="text.secondary">
              {order.deliverySpeed}
            </Typography>
          </Box>

          <Box display="flex" gap={1} flexWrap="wrap">
            <DeadlineBadge deadline={order.deadline} />
            <StatusBadge status={order.status} />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default OrderCard;
