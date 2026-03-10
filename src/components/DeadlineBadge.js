import React from 'react';
import { Chip } from '@mui/material';
import { getDeadlineColor, getDeadlineLabel } from '../utils/dateUtils';

const DeadlineBadge = ({ deadline }) => {
  const color = getDeadlineColor(deadline);
  const label = getDeadlineLabel(deadline);
  return (
    <Chip
      label={label}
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

export default DeadlineBadge;
