import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginSesionPage from '../features/autenticacion/pages/LoginSesionPage';
import RegistroPage from '../features/autenticacion/pages/RegistroPage';
import RecuperarPage from '../features/autenticacion/pages/RecuperarPage';
import MenuPage from '../features/menu-principal/pages/MenuPage';
import ExplorarPage from '../features/explorar/pages/ExplorarPage';
import MisViajesPage from '../features/mis-viajes/pages/MisViajesPage';
import NotificacionesPage from '../features/notificaciones/pages/NotificacionesPage';
function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginSesionPage />} />
        <Route path="/registro" element={<RegistroPage />} />
        <Route path="/recuperar" element={<RecuperarPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="*" element={<Navigate to="/login" />} />
        <Route path="/explorar" element={<ExplorarPage />} />
        <Route path="/mis-viajes" element={<MisViajesPage />} />
        <Route path="/notificaciones" element={<NotificacionesPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;