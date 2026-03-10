import React, { useState } from 'react';
import {
  Box,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  CircularProgress,
} from '@mui/material';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { getOrdersByDeadlineDate } from '../services/firebaseService';
import OrderCard from '../components/OrderCard';
import { format } from 'date-fns';

const PRIORITY_DOT_COLORS = {
  VIP: '#7C3AED',
  High: '#EA580C',
  Normal: '#6B7280',
};

const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [dayOrders, setDayOrders] = useState([]);
  const [loadingDay, setLoadingDay] = useState(false);
  const [activeDates] = useState({});

  const handleDateClick = async (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    setSelectedDate(date);
    setModalOpen(true);
    setLoadingDay(true);
    const orders = await getOrdersByDeadlineDate(dateStr);
    setDayOrders(orders);
    setLoadingDay(false);
  };

  const tileContent = ({ date, view }) => {
    if (view !== 'month') return null;
    const dateStr = format(date, 'yyyy-MM-dd');
    const dots = activeDates[dateStr];
    if (!dots || dots.length === 0) return null;
    return (
      <Box display="flex" justifyContent="center" gap={0.3} mt={0.2}>
        {dots.slice(0, 3).map((priority, i) => (
          <Box
            key={i}
            sx={{
              width: 5,
              height: 5,
              borderRadius: '50%',
              background: PRIORITY_DOT_COLORS[priority] || '#6B7280',
            }}
          />
        ))}
      </Box>
    );
  };

  return (
    <Box sx={{ background: '#F8F9FC', minHeight: '100%', pb: 2 }}>
      <Box sx={{ background: '#fff', px: 2, py: 1.5, borderBottom: '1px solid #E5E7EB' }}>
        <Typography variant="h6" fontWeight={700}>
          Deadline Calendar
        </Typography>
      </Box>

      <Box sx={{ px: 2, pt: 2 }}>
        <Box
          sx={{
            background: '#fff',
            borderRadius: '12px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
            p: 1,
            '.react-calendar': {
              width: '100%',
              border: 'none',
              fontFamily: 'Nunito, sans-serif',
            },
            '.react-calendar__tile--active': {
              background: '#6D28D9 !important',
              borderRadius: '8px',
            },
            '.react-calendar__tile:hover': {
              background: '#6D28D918',
              borderRadius: '8px',
            },
            '.react-calendar__navigation button': {
              color: '#6D28D9',
              fontWeight: 700,
              fontFamily: 'Fredoka, sans-serif',
            },
          }}
        >
          <Calendar
            onClickDay={handleDateClick}
            tileContent={tileContent}
            locale="en-US"
          />
        </Box>

        <Box display="flex" gap={2} mt={2} flexWrap="wrap">
          {Object.entries(PRIORITY_DOT_COLORS).map(([label, color]) => (
            <Box key={label} display="flex" alignItems="center" gap={0.5}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
              <Typography variant="caption" color="text.secondary">{label}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{ sx: { borderRadius: '12px', m: 2 } }}
      >
        <DialogTitle>
          <Typography fontWeight={700}>
            Orders due {selectedDate ? format(selectedDate, 'MMM dd, yyyy') : ''}
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ pb: 2 }}>
          {loadingDay ? (
            <Box display="flex" justifyContent="center" py={3}>
              <CircularProgress color="primary" />
            </Box>
          ) : dayOrders.length === 0 ? (
            <Typography variant="body2" color="text.secondary" textAlign="center" py={3}>
              No orders due on this date.
            </Typography>
          ) : (
            dayOrders.map((order) => <OrderCard key={order.id} order={order} />)
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default CalendarPage;
