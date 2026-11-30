import { useNavigate } from 'react-router-dom';
import FormExplorar from '../components/FormExplorar';
import useExplorar from '../hooks/useExplorar';
import '../explorar.css';

function ExplorarPage() {
  const navegar = useNavigate();
  const {
    destinos,
    accederViaje,
    mensajeAlerta,
  } = useExplorar();

  return (
    <div className="explorar-panel">
      <img
        className="logo-explorar"
        src="/ave.png"
        alt="Logo de la aplicación Mitus"
      />

      <button
        type="button"
        className="boton-titulo-naranja"
        onClick={() => navegar('/menu')}
      >
        ↩ Explorar Viajes
      </button>

      <FormExplorar
        destinos={destinos}
        accederViaje={accederViaje}
        mensajeAlerta={mensajeAlerta}
      />
    </div>
  );
}

export default ExplorarPage;