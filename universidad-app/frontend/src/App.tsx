import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/auth/Login';
// import LoginTest from './components/auth/LoginTest'; // Descomentar para probar
import Dashboard from './components/dashboard/Dashboard';
import DocentesPage from './pages/DocentesPage';
import Profile from './pages/Profile';
import CrearUsuarioPage from './pages/CrearUsuarioPage';
import GestionUsuariosPage from './pages/GestionUsuariosPage';
import HistorialNotificacionesPage from './pages/HistorialNotificacionesPage';
import MisNotificacionesPage from './pages/MisNotificacionesPage';
import Layout from './components/common/Layout';
import './index.css';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  return !user ? <>{children}</> : <Navigate to="/" replace />;
}

function AdminRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'administrador') {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Acceso Denegado</h2>
        <p>Solo los administradores pueden acceder a esta sección.</p>
        <button onClick={() => window.location.href = '/'} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
          Volver al Dashboard
        </button>
      </div>
    );
  }

  return <>{children}</>;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          <Route path="/" element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/docentes" element={
            <AdminRoute>
              <Layout>
                <DocentesPage />
              </Layout>
            </AdminRoute>
          } />
          <Route path="/perfil" element={
            <ProtectedRoute>
              <Layout>
                <Profile />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/crear-usuario" element={
            <AdminRoute>
              <Layout>
                <CrearUsuarioPage />
              </Layout>
            </AdminRoute>
          } />
          <Route path="/gestion-usuarios" element={
            <AdminRoute>
              <Layout>
                <GestionUsuariosPage />
              </Layout>
            </AdminRoute>
          } />
          <Route path="/historial-notificaciones" element={
            <AdminRoute>
              <Layout>
                <HistorialNotificacionesPage />
              </Layout>
            </AdminRoute>
          } />
          <Route path="/mis-notificaciones" element={
            <ProtectedRoute>
              <Layout>
                <MisNotificacionesPage />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;