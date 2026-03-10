import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import OrdersPage from './pages/OrdersPage';
import OrderDetailPage from './pages/OrderDetailPage';
import CalendarPage from './pages/CalendarPage';
import DraftOrdersPage from './pages/DraftOrdersPage';
import AlertsPage from './pages/AlertsPage';
import CustomerHistoryPage from './pages/CustomerHistoryPage';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" replace />;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route
      path="/dashboard"
      element={<PrivateRoute><DashboardPage /></PrivateRoute>}
    />
    <Route
      path="/orders"
      element={<PrivateRoute><OrdersPage /></PrivateRoute>}
    />
    <Route
      path="/orders/:id"
      element={<PrivateRoute><OrderDetailPage /></PrivateRoute>}
    />
    <Route
      path="/calendar"
      element={<PrivateRoute><CalendarPage /></PrivateRoute>}
    />
    <Route
      path="/drafts"
      element={<PrivateRoute><DraftOrdersPage /></PrivateRoute>}
    />
    <Route
      path="/alerts"
      element={<PrivateRoute><AlertsPage /></PrivateRoute>}
    />
    <Route
      path="/history/:email"
      element={<PrivateRoute><CustomerHistoryPage /></PrivateRoute>}
    />
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes>
);

export default AppRoutes;
