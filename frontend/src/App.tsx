import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AdminLayout } from './components/layout/AdminLayout';
import { ResidentLayout } from './components/layout/ResidentLayout';
import { LoginPage } from './pages/auth/LoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { ResidentesPage } from './pages/admin/ResidentesPage';
import { PaqueteriaPage } from './pages/admin/PaqueteriaPage';
import { IncidenciasPage } from './pages/admin/IncidenciasPage';
import { ComunicadosPage } from './pages/admin/ComunicadosPage';
import { FinanzasPage } from './pages/admin/FinanzasPage';
import { ResidentHomePage } from './pages/resident/ResidentHomePage';
import { ResidentPaquetesPage } from './pages/resident/ResidentPaquetesPage';
import { ResidentIncidenciasPage } from './pages/resident/ResidentIncidenciasPage';
import { ResidentComunicadosPage } from './pages/resident/ResidentComunicadosPage';
import { ResidentPagosPage } from './pages/resident/ResidentPagosPage';
import { ResidentDeptoPage } from './pages/resident/ResidentDeptoPage';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  return user ? <>{children}</> : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<PrivateRoute><AdminLayout /></PrivateRoute>}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="residentes" element={<ResidentesPage />} />
            <Route path="paqueteria" element={<PaqueteriaPage />} />
            <Route path="incidencias" element={<IncidenciasPage />} />
            <Route path="comunicados" element={<ComunicadosPage />} />
            <Route path="finanzas" element={<FinanzasPage />} />
          </Route>
          <Route path="/residente" element={<PrivateRoute><ResidentLayout /></PrivateRoute>}>
            <Route index element={<ResidentHomePage />} />
            <Route path="paquetes" element={<ResidentPaquetesPage />} />
            <Route path="incidencias" element={<ResidentIncidenciasPage />} />
            <Route path="avisos" element={<ResidentComunicadosPage />} />
            <Route path="pagos" element={<ResidentPagosPage />} />
            <Route path="perfil" element={<ResidentDeptoPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
