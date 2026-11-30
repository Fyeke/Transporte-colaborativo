import { useNavigate } from 'react-router-dom';
import FormNotificaciones from '../components/FormNotificaciones';
import useNotificacion from '../hooks/useNotificacion';
import '../notificaciones.css';

function NotificacionesPage() {
  const navegar = useNavigate();
  const {
    notificaciones,
    limpiarNotificaciones,
    mensajeAlerta,
  } = useNotificacion();

  return (
    <div className="notificaciones-panel">
      <img
        className="logo-notificaciones"
        src="/ave.png"
        alt="Logo de la aplicación Mitus"
      />

      <button
        type="button"
        className="boton-titulo-naranja"
        onClick={() => navegar('/menu')}
      >
        ↩ Notificaciones
      </button>

      <FormNotificaciones
        notificaciones={notificaciones}
        limpiarNotificaciones={limpiarNotificaciones}
        mensajeAlerta={mensajeAlerta}
      />
    </div>
  );
}

export default NotificacionesPage;