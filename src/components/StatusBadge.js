import React from 'react';
import { Chip } from '@mui/material';

const STATUS_COLORS = {
  'Script Review': '#3B82F6',
  'Script Approved': '#16A34A',
  'In Progress': '#EA580C',
  'Preview Sent': '#7C3AED',
  'Completed': '#15803D',
  'Draft': '#6B7280',
};

const StatusBadge = ({ status }) => {
  const color = STATUS_COLORS[status] || '#6B7280';
  return (
    <Chip
      label={status}
      size="small"
      sx={{
        backgroundColor: `${color}18`,
        color,
        fontWeight: 700,
        fontSize: '0.7rem',
        height: 22,
        border: `1px solid ${color}40`,
      }}
    />
  );
};

export default StatusBadge;
