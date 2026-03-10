import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  BottomNavigation,
  BottomNavigationAction,
  CssBaseline,
} from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ListAltIcon from '@mui/icons-material/ListAlt';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import NotificationsIcon from '@mui/icons-material/Notifications';
import theme from './theme';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AppRoutes from './routes';
import { initNotifications, onForegroundMessage } from './services/notificationService';

const BOTTOM_NAV_HEIGHT = 56;
const NAV_ROUTES = ['/dashboard', '/orders', '/calendar', '/drafts', '/alerts'];

const AppShell = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isOrderDetail = location.pathname.match(/^\/orders\/.+/);
  const showNav = user && !location.pathname.startsWith('/login') && !isOrderDetail;
  const currentTab = NAV_ROUTES.findIndex((r) => location.pathname.startsWith(r));

  useEffect(() => {
    if (user) {
      initNotifications().catch(() => {});
      onForegroundMessage((payload) => {
        console.log('FCM message:', payload);
      }).catch(() => {});
    }
  }, [user]);

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: '#F8F9FC',
        maxWidth: 600,
        mx: 'auto',
      }}
    >
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          pb: showNav ? `${BOTTOM_NAV_HEIGHT}px` : 0,
        }}
      >
        <AppRoutes />
      </Box>

      {showNav && (
        <Box
          sx={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            maxWidth: 600,
            mx: 'auto',
            zIndex: 100,
          }}
        >
          <BottomNavigation
            value={currentTab >= 0 ? currentTab : false}
            onChange={(_, newValue) => navigate(NAV_ROUTES[newValue])}
            sx={{ height: BOTTOM_NAV_HEIGHT, boxShadow: '0 -1px 4px rgba(0,0,0,0.08)' }}
          >
            <BottomNavigationAction label="Dashboard" icon={<DashboardIcon />} sx={{ '&.Mui-selected': { color: '#6D28D9' } }} />
            <BottomNavigationAction label="Orders" icon={<ListAltIcon />} sx={{ '&.Mui-selected': { color: '#6D28D9' } }} />
            <BottomNavigationAction label="Calendar" icon={<CalendarMonthIcon />} sx={{ '&.Mui-selected': { color: '#6D28D9' } }} />
            <BottomNavigationAction label="Drafts" icon={<FolderOpenIcon />} sx={{ '&.Mui-selected': { color: '#6D28D9' } }} />
            <BottomNavigationAction label="Alerts" icon={<NotificationsIcon />} sx={{ '&.Mui-selected': { color: '#6D28D9' } }} />
          </BottomNavigation>
        </Box>
      )}
    </Box>
  );
};

const App = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  </ThemeProvider>
);

export default App;
