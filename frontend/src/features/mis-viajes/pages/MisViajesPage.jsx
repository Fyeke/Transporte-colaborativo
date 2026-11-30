import { useNavigate } from 'react-router-dom';
import FormViajes from '../components/FormViajes';
import useViajes from '../hooks/useViajes';
import '../mis-viajes.css';

function MisViajesPage() {
  const navegar = useNavigate();
  const {
    viajesConfirmados,
    cancelarViaje,
    mensajeAlerta,
  } = useViajes();

  return (
    <div className="viajes-panel">
      <img
        className="logo-viajes"
        src="/ave.png"
        alt="Logo de la aplicación Mitus"
      />

      <button
        type="button"
        className="boton-titulo-amarillo"
        onClick={() => navegar('/menu')}
      >
        ↩ Mis Viajes Confirmados
      </button>

      <FormViajes
        viajesConfirmados={viajesConfirmados}
        cancelarViaje={cancelarViaje}
        mensajeAlerta={mensajeAlerta}
      />
    </div>
  );
}

export default MisViajesPage;