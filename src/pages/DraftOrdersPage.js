import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Skeleton,
  Button,
  Dialog,
  DialogTitle,
  DialogActions,
  Snackbar,
  Alert,
} from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { getDraftOrders, restoreOrderFromDraft, deleteOrder } from '../services/firebaseService';
import OrderCard from '../components/OrderCard';

const DraftOrdersPage = () => {
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });

  const loadDrafts = async () => {
    setLoading(true);
    const data = await getDraftOrders();
    setDrafts(data);
    setLoading(false);
  };

  useEffect(() => {
    loadDrafts();
  }, []);

  const handleRestore = async (id) => {
    setActionLoading(true);
    try {
      await restoreOrderFromDraft(id);
      setSnack({ open: true, msg: 'Order restored to Script Review.', severity: 'success' });
      loadDrafts();
    } catch {
      setSnack({ open: true, msg: 'Restore failed.', severity: 'error' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setActionLoading(true);
    try {
      await deleteOrder(confirmDelete);
      setConfirmDelete(null);
      setSnack({ open: true, msg: 'Order deleted.', severity: 'success' });
      loadDrafts();
    } catch {
      setSnack({ open: true, msg: 'Delete failed.', severity: 'error' });
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <Box sx={{ background: '#F8F9FC', minHeight: '100%', pb: 2 }}>
      <Box sx={{ background: '#fff', px: 2, py: 1.5, borderBottom: '1px solid #E5E7EB' }}>
        <Typography variant="h6" fontWeight={700}>
          Draft Orders
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {drafts.length} draft{drafts.length !== 1 ? 's' : ''}
        </Typography>
      </Box>

      <Box sx={{ px: 2, pt: 2 }}>
        {loading ? (
          [1, 2, 3].map((i) => (
            <Skeleton key={i} variant="rectangular" height={120} sx={{ borderRadius: '12px', mb: 1.5 }} />
          ))
        ) : drafts.length === 0 ? (
          <Box textAlign="center" py={6}>
            <Typography variant="body1" color="text.secondary" fontWeight={600}>
              No draft orders
            </Typography>
          </Box>
        ) : (
          drafts.map((order) => (
            <Box key={order.id} mb={0.5}>
              <OrderCard order={order} />
              <Box display="flex" gap={1} px={1} pb={1.5}>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<RestoreIcon />}
                  onClick={() => handleRestore(order.id)}
                  disabled={actionLoading}
                  sx={{ borderRadius: 2, fontWeight: 700 }}
                >
                  Restore
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteOutlineIcon />}
                  onClick={() => setConfirmDelete(order.id)}
                  disabled={actionLoading}
                  sx={{ borderRadius: 2, fontWeight: 700 }}
                >
                  Delete
                </Button>
              </Box>
            </Box>
          ))
        )}
      </Box>

      <Dialog
        open={Boolean(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
        PaperProps={{ sx: { borderRadius: '12px', m: 2 } }}
      >
        <DialogTitle>
          <Typography fontWeight={700}>Delete Order?</Typography>
          <Typography variant="body2" color="text.secondary">
            This action cannot be undone.
          </Typography>
        </DialogTitle>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setConfirmDelete(null)} variant="outlined" sx={{ borderRadius: 2 }}>
            Cancel
          </Button>
          <Button
            onClick={handleDelete}
            variant="contained"
            color="error"
            disabled={actionLoading}
            sx={{ borderRadius: 2 }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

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

export default DraftOrdersPage;
