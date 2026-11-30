import Boton from '../../../components/ui/Boton';

function FormExplorar(props) {
  const destinos = props.destinos;
  const accederViaje = props.accederViaje;
  const mensajeAlerta = props.mensajeAlerta;

  return (
    <div className="formulario-explorar">
      
      {mensajeAlerta ? (
        <p className="mensaje-exito">{mensajeAlerta}</p>
      ) : null}

      
      {destinos.map((viaje) => (
        <div key={viaje.id} className="tarjeta-viaje">
          
          <div className="fila-ruta">
            <span className="etiqueta-naranja">{viaje.origen}</span>
            <span className="etiqueta-amarilla">{viaje.destino}</span>
          </div>

          <p>Hora de salida: <strong>{viaje.hora}</strong></p>
          <p>Cupos libres: <strong>{viaje.cupos}</strong></p>

          <div className="fila-inferior">
            <span className="etiqueta-amarilla">Tarifa {viaje.tarifa}</span>
            
            <Boton
              tipo="button"
              texto="Acceder a Viaje"
              variante="primario"
              alHacerClic={() => {
                accederViaje(viaje.origen, viaje.destino);
              }}
            />
          </div>

        </div>
      ))}

    </div>
  );
}

export default FormExplorar;