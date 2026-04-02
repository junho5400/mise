import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { ThemeProvider, createGlobalStyle } from 'styled-components';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import EnhancedNavigation from './components/EnhancedNavigation';

// Lazy-loaded route components
const EnhancedHome = lazy(() => import('./components/EnhancedHome'));
const EnhancedChatInterface = lazy(() => import('./components/EnhancedChatInterface'));
const EnhancedSavedRecipes = lazy(() => import('./components/EnhancedSavedRecipes'));
const EnhancedPreferences = lazy(() => import('./components/EnhancedPreferences'));
const ShoppingList = lazy(() => import('./components/ShoppingList'));
const Fridge = lazy(() => import('./components/Fridge'));
const Login = lazy(() => import('./components/Login'));
const Register = lazy(() => import('./components/Register'));

// Global styles
const GlobalStyle = createGlobalStyle`
  h1, h2, h3, h4, h5 {
    font-family: 'DM Serif Display', Georgia, serif;
    letter-spacing: -0.02em;
  }
`;

const GlobalContainer = styled.div`
  font-family: 'DM Sans', sans-serif;
  background-color: #ffffff;
  min-height: 100vh;
  color: #1a1a2e;
  letter-spacing: -0.01em;
  line-height: 1.6;
`;

const MainContent = styled.main`
  min-height: calc(100vh - 70px);
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #ffffff;
`;

const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #e8e2d9;
  border-top: 4px solid #c45d3e;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const SuspenseFallback = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 70px);
`;

// Theme definition
const theme = {
  colors: {
    primary: '#c45d3e',
    secondary: '#5a7d6a',
    accent: '#1a1a2e',
    background: '#ffffff',
    cardBg: '#ffffff',
    text: '#1a1a2e',
    textLight: '#6b7280',
    border: '#e8e2d9',
    error: '#c0392b',
    success: '#27ae60',
    highlight: '#e8c87a'
  },
  fonts: {
    body: "'DM Sans', sans-serif",
    heading: "'DM Serif Display', Georgia, serif"
  },
  shadows: {
    small: '0 2px 5px rgba(0, 0, 0, 0.05)',
    medium: '0 5px 15px rgba(0, 0, 0, 0.1)',
    large: '0 10px 25px rgba(0, 0, 0, 0.15)'
  },
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '16px',
    extraLarge: '24px'
  }
};

// Configure axios with base URL
axios.defaults.baseURL = process.env.REACT_APP_API_URL || '';

// Add authorization header to requests
axios.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Protected route component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} />;
  }

  return children;
};

// Page transition wrapper
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

// Routes wrapper component
const AppRoutes = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  return (
    <AnimatePresence mode="wait">
      <Suspense
        fallback={
          <SuspenseFallback>
            <Spinner />
          </SuspenseFallback>
        }
      >
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageWrapper>
                <EnhancedHome />
              </PageWrapper>
            }
          />

          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <EnhancedChatInterface initialMessage={location.state?.initialMessage} />
                </PageWrapper>
              </ProtectedRoute>
            }
          />

          <Route
            path="/recipes"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <EnhancedSavedRecipes />
                </PageWrapper>
              </ProtectedRoute>
            }
          />

          <Route
            path="/preferences"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <EnhancedPreferences />
                </PageWrapper>
              </ProtectedRoute>
            }
          />

          <Route
            path="/fridge"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <Fridge />
                </PageWrapper>
              </ProtectedRoute>
            }
          />

          <Route
            path="/shopping-list"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <ShoppingList />
                </PageWrapper>
              </ProtectedRoute>
            }
          />

          <Route
            path="/login"
            element={
              isAuthenticated ?
              <Navigate to="/" /> :
              <PageWrapper>
                <Login />
              </PageWrapper>
            }
          />

          <Route
            path="/register"
            element={
              isAuthenticated ?
              <Navigate to="/" /> :
              <PageWrapper>
                <Register />
              </PageWrapper>
            }
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

// App content with auth state
const AppContent = () => {
  const { isAuthenticated, user, logout, isLoading } = useAuth();

  if (isLoading) {
    return (
      <LoadingContainer>
        <Spinner />
      </LoadingContainer>
    );
  }

  return (
    <GlobalContainer>
      <GlobalStyle />
      <EnhancedNavigation
        isAuthenticated={isAuthenticated}
        user={user}
        onLogout={logout}
      />
      <MainContent>
        <ErrorBoundary>
          <AppRoutes />
        </ErrorBoundary>
      </MainContent>
    </GlobalContainer>
  );
};

// Main App component
const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
