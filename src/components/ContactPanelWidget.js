import React from 'react';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';

const ContactPanelWidget = ({ order }) => {
  const handleEmail = () => {
    if (order.email) {
      window.open(`mailto:${order.email}`, '_blank');
    }
  };

  const handleWhatsApp = () => {
    if (order.whatsapp) {
      const phone = order.whatsapp.replace(/\D/g, '');
      window.open(`https://wa.me/${phone}`, '_blank');
    }
  };

  const handleInstagram = () => {
    if (order.instagram) {
      const handle = order.instagram.replace('@', '');
      window.open(`https://instagram.com/${handle}`, '_blank');
    }
  };

  return (
    <Box display="flex" gap={1.5} alignItems="center">
      {order.email && (
        <Tooltip title={order.email}>
          <IconButton
            onClick={handleEmail}
            sx={{ background: '#3B82F618', color: '#3B82F6', borderRadius: 2 }}
            size="small"
          >
            <EmailIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
      {order.whatsapp && (
        <Tooltip title={order.whatsapp}>
          <IconButton
            onClick={handleWhatsApp}
            sx={{ background: '#16A34A18', color: '#16A34A', borderRadius: 2 }}
            size="small"
          >
            <WhatsAppIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
      {order.instagram && (
        <Tooltip title={order.instagram}>
          <IconButton
            onClick={handleInstagram}
            sx={{ background: '#7C3AED18', color: '#7C3AED', borderRadius: 2 }}
            size="small"
          >
            <InstagramIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
      {!order.email && !order.whatsapp && !order.instagram && (
        <Typography variant="body2" color="text.secondary">
          No contact info.
        </Typography>
      )}
    </Box>
  );
};

export default ContactPanelWidget;
