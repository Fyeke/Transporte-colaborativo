import FormRecuperar from '../components/FormRecuperar';
import useRecuperar from '../hooks/useRecuperar';
import '../autenticacion.css';
import { useNavigate } from 'react-router-dom';

function RecuperarPage() {
  const {
    correo,
    setCorreo,
    mensajeAlerta,
    esValido,
    validarRecuperacion,
  } = useRecuperar();

  const navegar = useNavigate();

  return (
    <div className="inicio-panel">
      <img
        className="portada-app"
        src="/ave.png"
        alt="Logo recuperación de contraseña"
      />

      <FormRecuperar
        correo={correo}
        setCorreo={setCorreo}
        mensajeAlerta={mensajeAlerta}
        esValido={esValido}
        validarRecuperacion={validarRecuperacion}
        alVolver={() => navegar('/login')}
      />
    </div>
  );
}

export default RecuperarPage;