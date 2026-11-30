import FormRegistro from '../components/FormRegistro';
import '../autenticacion.css';
import useRegistro from '../hooks/useRegistro';
import { useNavigate } from 'react-router-dom';


function RegistroPage() {
const {
 rolRegistro,
 seleccionarRolRegistro,
 datosRegistro,
 actualizarCampo,
 mensajeAlerta,
 esValido,
 validarRegistro, 
 seIntentoEnviar,
} = useRegistro();

  const navegar = useNavigate();

  return (
    <div className="inicio-panel">
      <img
        className="portada-app"
        src="/ave.png"
        alt="Foto de registro de la aplicación"
      />

        <div className="rol-seleccionado-registro">
        <button
          type="button"
          className={`boton-pasajero ${rolRegistro === 'Pasajero' ? 'activo' : ''}`}
          onClick={() => seleccionarRolRegistro('Pasajero')}> Pasajero
        </button>

        <button
          type="button"
          className={`boton-conductor ${rolRegistro === 'Conductor' ? 'activo' : ''}`}
          onClick={() => seleccionarRolRegistro('Conductor')}> Conductor
        </button>
      </div>
     

      <FormRegistro
      rolRegistro = {rolRegistro}
      datosRegistro={datosRegistro}
      actualizarCampo={actualizarCampo}
      mensajeAlerta={mensajeAlerta}
      esValido={esValido}
      validarRegistro={validarRegistro}
      seIntentoEnviar = {seIntentoEnviar}
      alVolver={() => navegar('/login')}
      />
    </div>
  );
}

export default RegistroPage;