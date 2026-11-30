import { useState } from 'react';

function useViajes() {

  const [mensajeAlerta, setMensajeAlerta] = useState('');


  const [viajesConfirmados, setViajesConfirmados] = useState([
    {id: 1,origen: 'Aquitania Pueblo',destino: 'La Capilla',hora: '2:30 PM',conductor: 'Carlos Ramírez',tarifa: '$2.500',estado: 'Confirmado',},
    {id: 2,origen: 'Playa Blanca',destino: 'Plaza Principal De Tota',hora: '4:30 PM',conductor: 'Laura Gómez',tarifa: '$2.500',estado: 'Pendiente',},
  ]);

  function cancelarViaje(idViaje, origen, destino) {
    const nuevaLista = viajesConfirmados.filter((viaje) => viaje.id !== idViaje);

    setViajesConfirmados(nuevaLista);
    
    setMensajeAlerta('Viaje cancelado: ' + origen + ' hasta ' + destino);
  }


  return {
    viajesConfirmados: viajesConfirmados,
    cancelarViaje: cancelarViaje,
    mensajeAlerta: mensajeAlerta,
  };
}

export default useViajes;