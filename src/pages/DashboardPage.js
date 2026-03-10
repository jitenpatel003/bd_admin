import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Skeleton,
  Divider,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import TodayIcon from '@mui/icons-material/Today';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { getDashboardOrders, getDashboardStats } from '../services/firebaseService';
import StatsWidget from '../components/StatsWidget';
import OrderCard from '../components/OrderCard';

const DashboardPage = () => {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe;
    const init = async () => {
      const s = await getDashboardStats();
      setStats(s);

      unsubscribe = getDashboardOrders((liveOrders) => {
        setOrders(liveOrders);
        setLoading(false);
      });
    };
    init();
    return () => { if (unsubscribe) unsubscribe(); };
  }, []);

  return (
    <Box sx={{ background: '#F8F9FC', minHeight: '100%', pb: 2 }}>
      <Box sx={{ background: '#fff', px: 2, py: 2, borderBottom: '1px solid #E5E7EB' }}>
        <Typography
          variant="h5"
          sx={{ fontFamily: 'Fredoka, sans-serif', color: '#6D28D9', fontWeight: 600 }}
        >
          Bubu Dudu
        </Typography>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          Admin Dashboard
        </Typography>
      </Box>

      <Box sx={{ px: 2, pt: 2 }}>
        {/* Stats Row */}
        <Box display="flex" gap={1.5} mb={2} flexWrap="wrap">
          <StatsWidget
            icon={<DashboardIcon fontSize="small" />}
            value={loading ? '...' : (stats?.activeOrders ?? 0)}
            label="Active Orders"
            color="#6D28D9"
          />
          <StatsWidget
            icon={<PriorityHighIcon fontSize="small" />}
            value={loading ? '...' : (stats?.urgentOrders ?? 0)}
            label="Urgent"
            color="#EA580C"
          />
        </Box>
        <Box display="flex" gap={1.5} mb={2} flexWrap="wrap">
          <StatsWidget
            icon={<TodayIcon fontSize="small" />}
            value={loading ? '...' : (stats?.dueToday ?? 0)}
            label="Due Today"
            color="#CA8A04"
          />
          <StatsWidget
            icon={<WarningAmberIcon fontSize="small" />}
            value={loading ? '...' : (stats?.overdueOrders ?? 0)}
            label="Overdue"
            color="#DC2626"
          />
        </Box>

        <Divider sx={{ mb: 2 }} />

        <Typography variant="h6" fontWeight={700} color="text.primary" mb={1.5}>
          Active Production
        </Typography>

        {loading ? (
          [1, 2, 3].map((i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              height={120}
              sx={{ borderRadius: '12px', mb: 1.5 }}
            />
          ))
        ) : orders.length === 0 ? (
          <Box textAlign="center" py={6}>
            <Typography variant="body1" color="text.secondary" fontWeight={600}>
              No active orders
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              Orders in Script Approved, In Progress, or Preview Sent will appear here.
            </Typography>
          </Box>
        ) : (
          orders.map((order) => <OrderCard key={order.id} order={order} />)
        )}
      </Box>
    </Box>
  );
};

export default DashboardPage;
