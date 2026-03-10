import React from 'react';
import { Box, Typography } from '@mui/material';
import { formatTimestamp } from '../utils/dateUtils';

const DOT_COLORS = {
  'Script Review': '#3B82F6',
  'Script Approved': '#16A34A',
  'In Progress': '#EA580C',
  'Preview Sent': '#7C3AED',
  'Completed': '#15803D',
  'Draft': '#6B7280',
};

const TimelineWidget = ({ timeline = [] }) => {
  if (!timeline.length) {
    return (
      <Typography variant="body2" color="text.secondary">
        No timeline events yet.
      </Typography>
    );
  }

  return (
    <Box>
      {[...timeline].reverse().map((event, idx) => (
        <Box key={idx} display="flex" gap={1.5} mb={1.5}>
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: DOT_COLORS[event.status] || '#6D28D9',
              mt: 0.6,
              flexShrink: 0,
            }}
          />
          <Box>
            <Typography variant="body2" fontWeight={700} color="text.primary">
              {event.status || event.action || 'Update'}
            </Typography>
            {event.note && (
              <Typography variant="caption" color="text.secondary">
                {event.note}
              </Typography>
            )}
            <Typography variant="caption" color="text.secondary" display="block">
              {formatTimestamp(event.createdAt)}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default TimelineWidget;
