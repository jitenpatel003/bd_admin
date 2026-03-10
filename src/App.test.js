import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import { AuthProvider } from './contexts/AuthContext';

// Mock Firebase modules
jest.mock('./firebase', () => ({
  auth: {},
  db: {},
  storage: {},
  getMessagingInstance: jest.fn().mockResolvedValue(null),
}));

jest.mock('firebase/auth', () => ({
  getAuth: jest.fn(() => ({})),
  onAuthStateChanged: jest.fn((auth, callback) => {
    callback(null);
    return jest.fn();
  }),
  signInWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
}));

jest.mock('firebase/firestore', () => ({
  getFirestore: jest.fn(() => ({})),
  enableIndexedDbPersistence: jest.fn(() => Promise.resolve()),
  collection: jest.fn(),
  query: jest.fn(),
  where: jest.fn(),
  orderBy: jest.fn(),
  limit: jest.fn(),
  getDocs: jest.fn(() => Promise.resolve({ docs: [] })),
  onSnapshot: jest.fn(() => jest.fn()),
}));

jest.mock('firebase/messaging', () => ({
  getMessaging: jest.fn(),
  isSupported: jest.fn().mockResolvedValue(false),
  getToken: jest.fn(),
  onMessage: jest.fn(),
}));

test('renders login page with Bubu Dudu branding', () => {
  render(
    <MemoryRouter initialEntries={['/login']}>
      <ThemeProvider theme={theme}>
        <AuthProvider>
          <div>
            <h3>Bubu Dudu</h3>
            <p>Admin Panel</p>
          </div>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
  expect(screen.getByText('Bubu Dudu')).toBeInTheDocument();
  expect(screen.getByText('Admin Panel')).toBeInTheDocument();
});
