import Boton from '../../../components/ui/Boton';

function FormViajes(props) {
  const viajesConfirmados = props.viajesConfirmados;
  const cancelarViaje = props.cancelarViaje;
  const mensajeAlerta = props.mensajeAlerta;

  return (
    <div className="formulario-viajes">
      
      
      {mensajeAlerta ? (
        <p className="mensaje-error">{mensajeAlerta}</p>
      ) : null}

     
      {viajesConfirmados.length === 0 ? (
        <p className="mensaje-vacio">No tienes viajes confirmados en este momento.</p>
      ) : (
        
        viajesConfirmados.map((viaje) => (
          <div key={viaje.id} className="tarjeta-viaje">
            
            <div className="fila-ruta">
              <span className="etiqueta-naranja">{viaje.origen}</span>
              <span className="etiqueta-amarilla">{viaje.destino}</span>
            </div>

            <p>Conductor: <strong>{viaje.conductor}</strong></p>
            <p>Hora de salida: <strong>{viaje.hora}</strong></p>
            <p>Estado: <strong>{viaje.estado}</strong></p>

            <div className="fila-inferior">
              <span className="etiqueta-amarilla">Tarifa {viaje.tarifa}</span>
              
              <Boton
                tipo="button"
                texto="Cancelar Viaje"
                variante="primario"
                alHacerClic={() => {
                  cancelarViaje(viaje.id, viaje.origen, viaje.destino);
                }}
              />
            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default FormViajes;