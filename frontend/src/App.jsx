import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import PublicHome from './pages/PublicHome.jsx';
import LoginPage from './pages/LoginPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import { login, fetchDashboard } from './api.js';

function App() {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem('stockflow-auth');
    return stored ? JSON.parse(stored) : null;
  });
  const [dashboard, setDashboard] = useState(null);
  const [loadingData, setLoadingData] = useState(false);
  const [globalError, setGlobalError] = useState('');

  useEffect(() => {
    if (auth) {
      loadDashboard(auth.role);
    } else {
      setDashboard(null);
    }
  }, [auth]);

  useEffect(() => {
    if (auth) {
      localStorage.setItem('stockflow-auth', JSON.stringify(auth));
    } else {
      localStorage.removeItem('stockflow-auth');
    }
  }, [auth]);

  async function handleLogin(form) {
    setGlobalError('');
    try {
      const result = await login(form);
      setAuth(result);
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message || 'Login failed' };
    }
  }

  async function loadDashboard(role) {
    setLoadingData(true);
    try {
      const result = await fetchDashboard(role);
      setDashboard(result);
    } catch (error) {
      setGlobalError(error.message || 'Unable to load dashboard data.');
      setDashboard(null);
    } finally {
      setLoadingData(false);
    }
  }

  function handleLogout() {
    setAuth(null);
    setDashboard(null);
    setGlobalError('');
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicHome auth={auth} />} />
        <Route
          path="/login"
          element={
            auth ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginPage onLogin={handleLogin} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            auth ? (
              <Dashboard
                auth={auth}
                onLogout={handleLogout}
                data={dashboard}
                loading={loadingData}
                error={globalError}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
