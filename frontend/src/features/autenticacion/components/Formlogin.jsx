import CampoTexto from '../../../components/ui/CampoTexto';
import Boton from '../../../components/ui/Boton';
import { Link } from 'react-router-dom';

function FormLogin({rolSeleccionado,usuario,setUsuario,contrasenia,setContrasenia,debeRecordar,setDebeRecordar,mensajeAlerta,esValido,validarInicioSesion,alIrARegistro,})
 {
  return (
    <form className="formulario-inicio-sesion" onSubmit={validarInicioSesion} noValidate>
      {mensajeAlerta && (
        <p className={esValido ? 'mensaje-exito' : 'mensaje-error'}>
          {mensajeAlerta}
        </p>
      )}

      <div className="campos-inicio-sesion">
        <CampoTexto
          etiqueta="Usuario"
          tipo="text"
          identificador="usuario-inicio-sesion"
          valor={usuario}
          alCambiar={(evento) => setUsuario(evento.target.value)}
        />

        <CampoTexto
          etiqueta="Contraseña"
          tipo="password"
          identificador="contrasenia-inicio-sesion"
          valor={contrasenia}
          alCambiar={(evento) => setContrasenia(evento.target.value)}
        />
        {rolSeleccionado === 'Usuario' && (
          <div className="recordar-inicio">
            <input
            type="checkbox"
            id="recordar-contrasenia"
            checked={debeRecordar}
            onChange={(evento) => setDebeRecordar(evento.target.checked)}
          /> 
          <label htmlFor="recordar-contrasenia">Recordar contraseña</label>
        </div>
        )}
        {rolSeleccionado === 'Usuario' && (
          <Link to="/recuperar" className="enlace-olvido">
           Olvidó su contraseña?
          </Link>
        )} 
        
      </div>

      <div className="formulario-aceptacion">
        <Boton texto="Login" tipo="submit" variante="primario" />

        {rolSeleccionado === 'Usuario' && (
          <Boton
            texto="Registrarse"
            tipo="button"
            variante="secundario"
            alHacerClic={alIrARegistro}
          />
        )}
      </div>
    </form>
  );
}

export default FormLogin;
