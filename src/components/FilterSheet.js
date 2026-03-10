import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  Button,
  Chip,
  TextField,
  Divider,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { ORDER_STATUSES, ORDER_PRIORITIES, DELIVERY_SPEEDS } from '../models/orderModel';

const COUNTRIES = ['India', 'USA', 'UK', 'Canada', 'Australia', 'UAE', 'Germany', 'France'];

const FilterSheet = ({ open, onClose, filters, onApply }) => {
  const [local, setLocal] = useState(filters || {});

  const toggleArr = (key, value) => {
    const arr = local[key] || [];
    const updated = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
    setLocal((prev) => ({ ...prev, [key]: updated }));
  };

  const isSelected = (key, value) => (local[key] || []).includes(value);

  const handleApply = () => {
    onApply(local);
    onClose();
  };

  const handleReset = () => {
    setLocal({});
    onApply({});
    onClose();
  };

  return (
    <Drawer anchor="bottom" open={open} onClose={onClose}>
      <Box sx={{ p: 2, maxHeight: '80vh', overflowY: 'auto' }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" fontWeight={700}>
            Filters
          </Typography>
          <IconButton size="small" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Typography variant="subtitle2" fontWeight={700} mb={1}>
          Status
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
          {ORDER_STATUSES.map((s) => (
            <Chip
              key={s}
              label={s}
              size="small"
              onClick={() => toggleArr('statuses', s)}
              variant={isSelected('statuses', s) ? 'filled' : 'outlined'}
              color={isSelected('statuses', s) ? 'primary' : 'default'}
            />
          ))}
        </Box>

        <Divider sx={{ my: 1.5 }} />

        <Typography variant="subtitle2" fontWeight={700} mb={1}>
          Priority
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
          {ORDER_PRIORITIES.map((p) => (
            <Chip
              key={p}
              label={p}
              size="small"
              onClick={() => toggleArr('priorities', p)}
              variant={isSelected('priorities', p) ? 'filled' : 'outlined'}
              color={isSelected('priorities', p) ? 'primary' : 'default'}
            />
          ))}
        </Box>

        <Divider sx={{ my: 1.5 }} />

        <Typography variant="subtitle2" fontWeight={700} mb={1}>
          Delivery Speed
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
          {DELIVERY_SPEEDS.map((d) => (
            <Chip
              key={d}
              label={d}
              size="small"
              onClick={() => toggleArr('deliverySpeeds', d)}
              variant={isSelected('deliverySpeeds', d) ? 'filled' : 'outlined'}
              color={isSelected('deliverySpeeds', d) ? 'primary' : 'default'}
            />
          ))}
        </Box>

        <Divider sx={{ my: 1.5 }} />

        <Typography variant="subtitle2" fontWeight={700} mb={1}>
          Country
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
          {COUNTRIES.map((c) => (
            <Chip
              key={c}
              label={c}
              size="small"
              onClick={() => toggleArr('countries', c)}
              variant={isSelected('countries', c) ? 'filled' : 'outlined'}
              color={isSelected('countries', c) ? 'primary' : 'default'}
            />
          ))}
        </Box>

        <Divider sx={{ my: 1.5 }} />

        <Typography variant="subtitle2" fontWeight={700} mb={1}>
          Deadline Range
        </Typography>
        <Box display="flex" gap={1} mb={2}>
          <TextField
            label="From"
            type="date"
            size="small"
            InputLabelProps={{ shrink: true }}
            value={local.deadlineFrom || ''}
            onChange={(e) => setLocal((prev) => ({ ...prev, deadlineFrom: e.target.value }))}
          />
          <TextField
            label="To"
            type="date"
            size="small"
            InputLabelProps={{ shrink: true }}
            value={local.deadlineTo || ''}
            onChange={(e) => setLocal((prev) => ({ ...prev, deadlineTo: e.target.value }))}
          />
        </Box>

        <Box display="flex" gap={1} mt={2}>
          <Button fullWidth variant="outlined" onClick={handleReset}>
            Reset
          </Button>
          <Button fullWidth variant="contained" onClick={handleApply}>
            Apply Filters
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
};

export default FilterSheet;
