import React from 'react';
import { Card, CardContent, Box, Typography } from '@mui/material';

const StatsWidget = ({ icon, value, label, color = '#6D28D9' }) => (
  <Card
    sx={{
      borderRadius: '12px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      background: '#fff',
      flex: 1,
      minWidth: 130,
    }}
  >
    <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: 2,
          background: `${color}18`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 1,
          color,
        }}
      >
        {icon}
      </Box>
      <Typography
        variant="h4"
        fontWeight={800}
        sx={{ fontFamily: 'Fredoka, sans-serif', color: '#111827', lineHeight: 1 }}
      >
        {value}
      </Typography>
      <Typography variant="caption" color="text.secondary" fontWeight={600}>
        {label}
      </Typography>
    </CardContent>
  </Card>
);

export default StatsWidget;
