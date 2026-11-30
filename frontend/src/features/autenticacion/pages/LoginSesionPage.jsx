import FormLogin from '../components/FormLogin';
import useAutenticacion from '../hooks/useAutenticacion';
import '../autenticacion.css';
import { useNavigate } from 'react-router-dom';


function LoginSesionPage() {
  const {
    rolSeleccionado,
    seleccionarRol,
    usuario,
    setUsuario,
    contrasenia,
    setContrasenia,
    debeRecordar,
    setDebeRecordar,
    mensajeAlerta,
    esValido,
    validarInicioSesion,
  } = useAutenticacion();
  const navegar = useNavigate()

  return (
    <div className="inicio-panel">
      <img
        className="portada-app"
        src="/ave.png"
        alt="Foto de inicio de sesión de la aplicación"
      />

      <div className="selector-roles">
        <button
          type="button"
          className={`boton-usuario ${rolSeleccionado === 'Usuario' ? 'activo' : ''}`}
          onClick={() => seleccionarRol('Usuario')}> Usuario
        </button>

        <span className="division"></span>

        <button
          type="button"
          className={`boton-administrador ${rolSeleccionado === 'Administrador' ? 'activo' : ''}`}
          onClick={() => seleccionarRol('Administrador')}> Administrador
        </button>
      </div>

      <FormLogin
        rolSeleccionado={rolSeleccionado}
        usuario={usuario}
        setUsuario={setUsuario}
        contrasenia={contrasenia}
        setContrasenia={setContrasenia}
        debeRecordar={debeRecordar}
        setDebeRecordar={setDebeRecordar}
        mensajeAlerta={mensajeAlerta}
        esValido={esValido}
        validarInicioSesion={validarInicioSesion}
        alIrARegistro={() => navegar('/registro')}
      />
    </div>
  );
}

export default LoginSesionPage;