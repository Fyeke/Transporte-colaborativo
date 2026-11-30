import Boton from '../../../components/ui/Boton';

function FormMenu({alIrAExplorar,alIrAMisViajes,alIrAProponerDestino,alIrASolicitudes,alIrANotificaciones,}) {
  return (

    <nav className="cuadricula-menu">
      <Boton
        tipo="button"
        texto="Explorar Viajes"
        variante="primario"
        alHacerClic={alIrAExplorar}
      />

      <Boton
        tipo="button"
        texto="Mis Viajes Confirmados"
        variante="secundario"
        alHacerClic={alIrAMisViajes}
      />

      <Boton
        tipo="button"
        texto="Proponer Destino"
        variante="primario"
        alHacerClic={alIrAProponerDestino}
      />

      <Boton
        tipo="button"
        texto="Mis Solicitudes"
        variante="secundario"
        alHacerClic={alIrASolicitudes}
      />

      <div className="boton-centrado-abajo">
        <Boton
          tipo="button"
          texto="Notificaciones"
          variante="primario"
          alHacerClic={alIrANotificaciones}
        />
      </div>
    </nav>
  );
}

export default FormMenu;