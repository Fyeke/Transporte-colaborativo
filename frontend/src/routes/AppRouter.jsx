import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginSesionPage from '../features/autenticacion/pages/LoginSesionPage';
import RegistroPage from '../features/autenticacion/pages/RegistroPage';
import RecuperarPage from '../features/autenticacion/pages/RecuperarPage';
import MenuPage from '../features/menu-principal/pages/MenuPage';

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginSesionPage />} />
        <Route path="/registro" element={<RegistroPage />} />
        <Route path="/recuperar" element={<RecuperarPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;