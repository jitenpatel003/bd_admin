import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Skeleton,
  Chip,
} from '@mui/material';
import CircleIcon from '@mui/icons-material/Circle';
import { getAlertsHistory, markAlertRead } from '../services/firebaseService';
import { formatTimestamp } from '../utils/dateUtils';
import { useNavigate } from 'react-router-dom';

const ALERT_TYPE_COLORS = {
  'New Order': '#6D28D9',
  'Script Review': '#3B82F6',
  'Deadline': '#CA8A04',
  'Overdue': '#DC2626',
  'Preview Sent': '#7C3AED',
};

const AlertsPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = getAlertsHistory((data) => {
      setAlerts(data);
      setLoading(false);
    });
    return () => { if (unsubscribe) unsubscribe(); };
  }, []);

  const handleAlertClick = async (alert) => {
    if (!alert.read) {
      await markAlertRead(alert.id);
    }
    if (alert.orderId) {
      navigate(`/orders/${alert.orderId}`);
    }
  };

  return (
    <Box sx={{ background: '#F8F9FC', minHeight: '100%', pb: 2 }}>
      <Box sx={{ background: '#fff', px: 2, py: 1.5, borderBottom: '1px solid #E5E7EB' }}>
        <Typography variant="h6" fontWeight={700}>
          Alerts
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Notification history
        </Typography>
      </Box>

      <Box sx={{ px: 2, pt: 2 }}>
        {loading ? (
          [1, 2, 3, 4].map((i) => (
            <Skeleton key={i} variant="rectangular" height={72} sx={{ borderRadius: '12px', mb: 1.5 }} />
          ))
        ) : alerts.length === 0 ? (
          <Box textAlign="center" py={6}>
            <Typography variant="body1" color="text.secondary" fontWeight={600}>
              No alerts yet
            </Typography>
          </Box>
        ) : (
          alerts.map((alert, idx) => (
            <Box key={alert.id}>
              <Box
                onClick={() => handleAlertClick(alert)}
                sx={{
                  background: alert.read ? '#fff' : '#6D28D918',
                  borderRadius: '12px',
                  p: 2,
                  mb: 1.5,
                  cursor: alert.orderId ? 'pointer' : 'default',
                  border: `1px solid ${alert.read ? '#E5E7EB' : '#6D28D930'}`,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.5,
                }}
              >
                {!alert.read && (
                  <CircleIcon sx={{ color: '#6D28D9', fontSize: 10, mt: 0.6, flexShrink: 0 }} />
                )}
                <Box flex={1}>
                  <Box display="flex" alignItems="center" justifyContent="space-between" mb={0.5}>
                    <Chip
                      label={alert.type || 'Alert'}
                      size="small"
                      sx={{
                        background: `${ALERT_TYPE_COLORS[alert.type] || '#6B7280'}18`,
                        color: ALERT_TYPE_COLORS[alert.type] || '#6B7280',
                        fontWeight: 700,
                        fontSize: '0.65rem',
                        height: 20,
                      }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {formatTimestamp(alert.createdAt)}
                    </Typography>
                  </Box>
                  <Typography variant="body2" fontWeight={alert.read ? 400 : 700} color="text.primary">
                    {alert.title || alert.message || 'New notification'}
                  </Typography>
                  {alert.body && (
                    <Typography variant="caption" color="text.secondary">
                      {alert.body}
                    </Typography>
                  )}
                </Box>
              </Box>
            </Box>
          ))
        )}
      </Box>
    </Box>
  );
};

export default AlertsPage;
