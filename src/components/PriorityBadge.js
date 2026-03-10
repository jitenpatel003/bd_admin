import React from 'react';
import { Chip } from '@mui/material';

const PRIORITY_COLORS = {
  Normal: '#6B7280',
  High: '#EA580C',
  VIP: '#7C3AED',
};

const PriorityBadge = ({ priority }) => {
  const color = PRIORITY_COLORS[priority] || '#6B7280';
  return (
    <Chip
      label={priority}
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

export default PriorityBadge;
