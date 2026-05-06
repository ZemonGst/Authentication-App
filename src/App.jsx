import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';

import LoginComponent from './components/authUiComponent/LoginComponent';
import RegisterUi from './components/authUiComponent/RegisterUi';
import DashboardComponent from './components/authUiComponent/DashboardComponent';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes - accessible only if NOT logged in */}
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<LoginComponent />} />
            <Route path="/register" element={<RegisterUi />} />
          </Route>

          {/* Protected Routes - accessible only if logged in */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardComponent />} />
          </Route>

          {/* Fallback routing */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
