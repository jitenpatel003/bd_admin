import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Button,
  Skeleton,
  Checkbox,
  Menu,
  MenuItem,
  Snackbar,
  Alert,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { getAllOrders, bulkUpdateStatus, bulkDeleteOrders } from '../services/firebaseService';
import OrderCard from '../components/OrderCard';
import FilterSheet from '../components/FilterSheet';
import { exportOrdersToCsv } from '../utils/exportCsv';

const applyFilters = (orders, filters, searchQuery) => {
  let result = [...orders];
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter(
      (o) =>
        (o.orderId && o.orderId.toLowerCase().includes(q)) ||
        (o.customerName && o.customerName.toLowerCase().includes(q)) ||
        (o.country && o.country.toLowerCase().includes(q)) ||
        (o.tags && o.tags.some((t) => t.toLowerCase().includes(q)))
    );
  }
  if (filters.statuses && filters.statuses.length > 0) {
    result = result.filter((o) => filters.statuses.includes(o.status));
  }
  if (filters.priorities && filters.priorities.length > 0) {
    result = result.filter((o) => filters.priorities.includes(o.priority));
  }
  if (filters.deliverySpeeds && filters.deliverySpeeds.length > 0) {
    result = result.filter((o) => filters.deliverySpeeds.includes(o.deliverySpeed));
  }
  if (filters.countries && filters.countries.length > 0) {
    result = result.filter((o) => filters.countries.includes(o.country));
  }
  if (filters.deadlineFrom) {
    result = result.filter((o) => o.deadline >= filters.deadlineFrom);
  }
  if (filters.deadlineTo) {
    result = result.filter((o) => o.deadline <= filters.deadlineTo);
  }
  return result;
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [filterOpen, setFilterOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const [bulkAnchor, setBulkAnchor] = useState(null);
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });
  const observerRef = useRef(null);
  const bottomRef = useRef(null);

  const lastDocRef = useRef(null);

  const loadOrders = useCallback(async (reset = false) => {
    if (reset) {
      setLoading(true);
      setOrders([]);
      lastDocRef.current = null;
      setHasMore(true);
    } else {
      setLoadingMore(true);
    }
    const { orders: newOrders, lastVisible } = await getAllOrders(reset ? null : lastDocRef.current);
    if (reset) {
      setOrders(newOrders);
    } else {
      setOrders((prev) => [...prev, ...newOrders]);
    }
    lastDocRef.current = lastVisible;
    setHasMore(newOrders.length === 20);
    setLoading(false);
    setLoadingMore(false);
  }, []);

  useEffect(() => {
    loadOrders(true);
  }, [loadOrders]);

  useEffect(() => {
    if (!bottomRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore && !loading) {
          loadOrders();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(bottomRef.current);
    observerRef.current = observer;
    return () => observer.disconnect();
  }, [hasMore, loadingMore, loading, loadOrders]);

  const filtered = applyFilters(orders, filters, search);

  const handleBulkAction = async (action) => {
    setBulkAnchor(null);
    try {
      if (action === 'complete') {
        await bulkUpdateStatus(selected, 'Completed');
        setSnack({ open: true, msg: 'Marked as completed.', severity: 'success' });
      } else if (action === 'draft') {
        await bulkUpdateStatus(selected, 'Draft');
        setSnack({ open: true, msg: 'Moved to drafts.', severity: 'success' });
      } else if (action === 'delete') {
        await bulkDeleteOrders(selected);
        setSnack({ open: true, msg: 'Orders deleted.', severity: 'success' });
      }
      setSelected([]);
      loadOrders(true);
    } catch (err) {
      setSnack({ open: true, msg: 'Operation failed.', severity: 'error' });
    }
  };

  const handleExport = () => {
    exportOrdersToCsv(filtered);
    setSnack({ open: true, msg: 'CSV exported.', severity: 'success' });
  };

  return (
    <Box sx={{ background: '#F8F9FC', minHeight: '100%', pb: 2 }}>
      <Box sx={{ background: '#fff', px: 2, py: 1.5, borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 10 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
          <Typography variant="h6" fontWeight={700}>
            All Orders
          </Typography>
          <Box display="flex" gap={0.5}>
            <IconButton size="small" onClick={handleExport} title="Export CSV">
              <FileDownloadIcon />
            </IconButton>
            <IconButton size="small" onClick={() => setFilterOpen(true)}>
              <FilterListIcon />
            </IconButton>
          </Box>
        </Box>
        <TextField
          fullWidth
          placeholder="Search by ID, name, country, tags..."
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {selected.length > 0 && (
        <Box
          sx={{ background: '#6D28D9', px: 2, py: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Typography variant="body2" color="white" fontWeight={700}>
            {selected.length} selected
          </Typography>
          <Button
            size="small"
            variant="contained"
            color="inherit"
            endIcon={<MoreVertIcon />}
            onClick={(e) => setBulkAnchor(e.currentTarget)}
            sx={{ color: '#6D28D9', background: '#fff' }}
          >
            Actions
          </Button>
        </Box>
      )}

      <Menu anchorEl={bulkAnchor} open={Boolean(bulkAnchor)} onClose={() => setBulkAnchor(null)}>
        <MenuItem onClick={() => handleBulkAction('complete')}>Mark Completed</MenuItem>
        <MenuItem onClick={() => handleBulkAction('draft')}>Move to Draft</MenuItem>
        <MenuItem onClick={() => handleBulkAction('delete')} sx={{ color: '#DC2626' }}>Delete</MenuItem>
      </Menu>

      <Box sx={{ px: 2, pt: 2 }}>
        {loading ? (
          [1, 2, 3, 4].map((i) => (
            <Skeleton key={i} variant="rectangular" height={120} sx={{ borderRadius: '12px', mb: 1.5 }} />
          ))
        ) : filtered.length === 0 ? (
          <Box textAlign="center" py={6}>
            <Typography variant="body1" color="text.secondary" fontWeight={600}>
              No orders found
            </Typography>
          </Box>
        ) : (
          filtered.map((order) => (
            <Box key={order.id} display="flex" alignItems="flex-start" gap={1}>
              <Checkbox
                size="small"
                checked={selected.includes(order.id)}
                onChange={(e) => {
                  if (e.target.checked) setSelected((prev) => [...prev, order.id]);
                  else setSelected((prev) => prev.filter((id) => id !== order.id));
                }}
                sx={{ mt: 1.5, ml: -1 }}
              />
              <Box flex={1}>
                <OrderCard order={order} />
              </Box>
            </Box>
          ))
        )}

        {loadingMore && (
          <Skeleton variant="rectangular" height={100} sx={{ borderRadius: '12px', mb: 1.5 }} />
        )}

        <div ref={bottomRef} style={{ height: 1 }} />

        {!hasMore && orders.length > 0 && (
          <Typography variant="body2" color="text.secondary" textAlign="center" py={2}>
            All orders loaded
          </Typography>
        )}
      </Box>

      <FilterSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onApply={setFilters}
      />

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

export default OrdersPage;
