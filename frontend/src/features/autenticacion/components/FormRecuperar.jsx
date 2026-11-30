import CampoTexto from '../../../components/ui/CampoTexto';
import Boton from '../../../components/ui/Boton';

function FormRecuperar({correo,setCorreo,mensajeAlerta,esValido,validarRecuperacion,alVolver,}) {
 
    return (
    <form className="formulario-registro" onSubmit={validarRecuperacion}>
        
      {mensajeAlerta && (
        <p className={esValido ? 'mensaje-exito' : 'mensaje-error'}>
          {mensajeAlerta}
        </p>
      )}

      <CampoTexto
        etiqueta="Correo Electrónico"
        tipo="email"
        identificador="correo-recuperar"
        valor={correo}
        alCambiar={(evento) => setCorreo(evento.target.value)}
      />

      <div className="acciones-registro">
        <Boton
          tipo="button"
          texto="Volver"
          variante="secundario"
          alHacerClic={alVolver}
        />

        <Boton
          tipo="submit"
          texto="Enviar"
          variante="primario"
        />
      </div>
    </form>
  );
}

export default FormRecuperar;