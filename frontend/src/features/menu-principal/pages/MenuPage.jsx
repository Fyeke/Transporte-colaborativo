import { useNavigate } from 'react-router-dom';
import FormMenu from '../components/FormMenu';
import useMenu from '../hooks/useMenu';
import '../menu.css';

function MenuPage() {
  const navegar = useNavigate();
  const { horaActual } = useMenu();

  return (
    <div className="menu-panel">
      <img
        className="logo-menu"
        src="/ave.png"
        alt="Logo de la aplicación"
      />

      <div className="reloj-digital">
        {horaActual}
      </div>

      <FormMenu
        alIrAExplorar={() => navegar('/explorar')}
        alIrAMisViajes={() => navegar('/mis-viajes')}
        alIrAProponerDestino={() => navegar('/publicar-viaje')}
        alIrASolicitudes={() => navegar('/mis-viajes')}
        alIrANotificaciones={() => navegar('/notificaciones')}
      />

      <button
        type="button"
        className="boton-cerrar-sesion"
        onClick={() => navegar('/login')}
      >
        Cerrar sesión
      </button>
    </div>
  );
}

export default MenuPage;