import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#6D28D9' },
    success: { main: '#16A34A' },
    warning: { main: '#EA580C' },
    error: { main: '#DC2626' },
    background: { default: '#F8F9FC', paper: '#FFFFFF' },
    text: { primary: '#111827', secondary: '#6B7280' },
    divider: '#E5E7EB',
  },
  typography: {
    fontFamily: 'Nunito, sans-serif',
    h1: { fontFamily: 'Fredoka, sans-serif' },
    h2: { fontFamily: 'Fredoka, sans-serif' },
    h3: { fontFamily: 'Fredoka, sans-serif' },
    h4: { fontFamily: 'Fredoka, sans-serif' },
    h5: { fontFamily: 'Fredoka, sans-serif' },
    h6: { fontFamily: 'Nunito, sans-serif', fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          background: '#FFFFFF',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, textTransform: 'none', fontWeight: 700, fontFamily: 'Nunito, sans-serif' },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 6, fontFamily: 'Nunito, sans-serif', fontWeight: 700 },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'small' },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: { background: '#FFFFFF', borderTop: '1px solid #E5E7EB' },
      },
    },
  },
});

export default theme;
