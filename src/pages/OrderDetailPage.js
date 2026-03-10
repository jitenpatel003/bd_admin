import React, { useEffect, useState, useCallback } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  Button,
  Chip,
  Snackbar,
  Alert,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getOrderById,
  updateOrderStatus,
  addTimelineEvent,
} from '../services/firebaseService';
import { sendApprovalEmail } from '../services/emailService';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import DeadlineBadge from '../components/DeadlineBadge';
import AdminNotesWidget from '../components/AdminNotesWidget';
import TimelineWidget from '../components/TimelineWidget';
import ContactPanelWidget from '../components/ContactPanelWidget';
import CustomerHistoryPage from './CustomerHistoryPage';
import { formatDate } from '../utils/dateUtils';

const ORDER_STATUSES = ['Script Review', 'Script Approved', 'In Progress', 'Preview Sent', 'Completed', 'Draft'];

const Section = ({ title, children }) => (
  <Card sx={{ mb: 2, borderRadius: '12px' }}>
    <CardContent>
      <Typography variant="subtitle1" fontWeight={700} color="text.primary" mb={1.5}>
        {title}
      </Typography>
      {children}
    </CardContent>
  </Card>
);

const InfoRow = ({ label, value }) => (
  <Box display="flex" justifyContent="space-between" mb={0.75}>
    <Typography variant="body2" color="text.secondary">{label}</Typography>
    <Typography variant="body2" fontWeight={600} color="text.primary">{value || 'N/A'}</Typography>
  </Box>
);

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState(false);
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });
  const [newStatus, setNewStatus] = useState('');

  const loadOrder = useCallback(async () => {
    setLoading(true);
    const data = await getOrderById(id);
    setOrder(data);
    setNewStatus(data?.status || '');
    setLoading(false);
  }, [id]);

  useEffect(() => {
    loadOrder();
  }, [loadOrder]);

  const showSnack = (msg, severity = 'success') =>
    setSnack({ open: true, msg, severity });

  const handleApproveScript = async () => {
    setStatusLoading(true);
    try {
      await updateOrderStatus(id, 'Script Approved');
      await addTimelineEvent(id, { status: 'Script Approved', note: 'Script approved by admin.' });
      try {
        await sendApprovalEmail(order);
      } catch {}
      showSnack('Script approved. Email sent.');
      loadOrder();
    } catch {
      showSnack('Failed to approve script.', 'error');
    } finally {
      setStatusLoading(false);
    }
  };

  const handleRequestChanges = async () => {
    setStatusLoading(true);
    try {
      await updateOrderStatus(id, 'Script Review');
      await addTimelineEvent(id, { status: 'Script Review', note: 'Changes requested by admin.' });
      showSnack('Changes requested.');
      loadOrder();
    } catch {
      showSnack('Failed to request changes.', 'error');
    } finally {
      setStatusLoading(false);
    }
  };

  const handleStatusChange = async () => {
    if (!newStatus || newStatus === order.status) return;
    setStatusLoading(true);
    try {
      await updateOrderStatus(id, newStatus);
      await addTimelineEvent(id, { status: newStatus, note: `Status updated to ${newStatus}.` });
      showSnack(`Status updated to ${newStatus}.`);
      loadOrder();
    } catch {
      showSnack('Failed to update status.', 'error');
    } finally {
      setStatusLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (!order) {
    return (
      <Box p={2}>
        <Typography color="error">Order not found.</Typography>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mt: 1 }}>
          Go Back
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ background: '#F8F9FC', minHeight: '100%', pb: 3 }}>
      {/* Header */}
      <Box
        sx={{
          background: '#fff',
          px: 2,
          py: 1.5,
          borderBottom: '1px solid #E5E7EB',
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <ArrowBackIcon
          sx={{ cursor: 'pointer', color: '#6D28D9' }}
          onClick={() => navigate(-1)}
        />
        <Box flex={1}>
          <Typography variant="h6" fontWeight={700} lineHeight={1.2}>
            #{order.orderId}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {order.customerName}
          </Typography>
        </Box>
        <StatusBadge status={order.status} />
      </Box>

      <Box sx={{ px: 2, pt: 2 }}>
        {/* Customer Details */}
        <Section title="Customer Details">
          <InfoRow label="Name" value={order.customerName} />
          <InfoRow label="Email" value={order.email} />
          <InfoRow label="WhatsApp" value={order.whatsapp} />
          <InfoRow label="Instagram" value={order.instagram} />
          <InfoRow label="Country" value={order.country} />
          <InfoRow label="Order Date" value={formatDate(order.orderDate)} />
          <Box mt={1.5}>
            <ContactPanelWidget order={order} />
          </Box>
        </Section>

        {/* Video Details */}
        <Section title="Video Details">
          <InfoRow label="Video Length" value={order.videoLength} />
          <InfoRow label="Delivery Speed" value={order.deliverySpeed} />
          <InfoRow label="Deadline" value={formatDate(order.deadline)} />
          <InfoRow label="Priority" value={order.priority} />
          <Box display="flex" gap={1} mt={1}>
            <DeadlineBadge deadline={order.deadline} />
            <PriorityBadge priority={order.priority} />
          </Box>
          {order.tags && order.tags.length > 0 && (
            <Box display="flex" flexWrap="wrap" gap={0.5} mt={1}>
              {order.tags.map((tag, i) => (
                <Chip key={i} label={tag} size="small" variant="outlined" />
              ))}
            </Box>
          )}
          {order.videoUrl && (
            <Box mt={1}>
              <Typography variant="body2" color="text.secondary">Video URL:</Typography>
              <Typography
                variant="body2"
                component="a"
                href={order.videoUrl}
                target="_blank"
                sx={{ color: '#6D28D9', wordBreak: 'break-all' }}
              >
                {order.videoUrl}
              </Typography>
            </Box>
          )}
        </Section>

        {/* Script */}
        <Section title="Script">
          {order.script ? (
            <Box
              sx={{
                background: '#F8F9FC',
                p: 1.5,
                borderRadius: 2,
                mb: 2,
                maxHeight: 200,
                overflowY: 'auto',
              }}
            >
              <Typography variant="body2" color="text.primary" style={{ whiteSpace: 'pre-wrap' }}>
                {order.script}
              </Typography>
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary" mb={2}>
              No script uploaded yet.
            </Typography>
          )}
          <Box display="flex" gap={1}>
            <Button
              variant="contained"
              size="small"
              color="success"
              disabled={statusLoading || order.status === 'Script Approved'}
              onClick={handleApproveScript}
            >
              Approve Script
            </Button>
            <Button
              variant="outlined"
              size="small"
              color="warning"
              disabled={statusLoading || order.status === 'Script Review'}
              onClick={handleRequestChanges}
            >
              Request Changes
            </Button>
          </Box>
        </Section>

        {/* Status Update */}
        <Section title="Update Status">
          <Box display="flex" gap={1} alignItems="center">
            <FormControl size="small" fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={newStatus}
                label="Status"
                onChange={(e) => setNewStatus(e.target.value)}
              >
                {ORDER_STATUSES.map((s) => (
                  <MenuItem key={s} value={s}>{s}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              variant="contained"
              size="small"
              onClick={handleStatusChange}
              disabled={statusLoading || newStatus === order.status}
              sx={{ whiteSpace: 'nowrap' }}
            >
              Update
            </Button>
          </Box>
        </Section>

        {/* Admin Notes */}
        <Section title="Admin Notes">
          <AdminNotesWidget
            orderId={id}
            notes={order.notes || []}
            onNoteAdded={loadOrder}
          />
        </Section>

        {/* Timeline */}
        <Section title="Timeline">
          <TimelineWidget timeline={order.timeline || []} />
        </Section>

        {/* Customer History */}
        {order.email && (
          <Section title="Customer History">
            <CustomerHistoryPage email={order.email} currentOrderId={order.id} inline />
          </Section>
        )}
      </Box>

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snack.severity} sx={{ borderRadius: 2 }}>
          {snack.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default OrderDetailPage;
