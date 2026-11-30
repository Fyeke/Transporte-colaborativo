import Boton from '../../../components/ui/Boton';

function FormNotificaciones(props) {

  const notificaciones = props.notificaciones;
  const limpiarNotificaciones = props.limpiarNotificaciones;
  const mensajeAlerta = props.mensajeAlerta;

  return (
    <div className="formulario-notificaciones">
      
     
      {mensajeAlerta ? (
        <p className="mensaje-exito">{mensajeAlerta}</p>
      ) : null}

      {notificaciones.length === 0 ? (
        <p className="mensaje-vacio">No tienes notificaciones nuevas</p>
      ) : (
      <div>
          
          {notificaciones.map((item) => (
            <div key={item.id} className="tarjeta-notificacion">
              
          <div className="fila-superior-noti">
            <span className="etiqueta-naranja">{item.titulo}</span>
            <span className="etiqueta-amarilla">{item.hora}</span>
          </div>

          <p className="texto-notificacion">{item.detalle}</p>
              
            </div>
          ))}

        <div className="acciones-notificaciones">
          <Boton
            tipo="button"
            texto="Limpiar Todo"
            variante="primario"
            alHacerClic={limpiarNotificaciones}
            />
        </div>

      </div>
      )}

    </div>
  );
}

export default FormNotificaciones;