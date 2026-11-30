import { useState } from 'react';

function useExplorar() {
  const [mensajeAlerta, setMensajeAlerta] = useState('');

  const destinos = [
    { id: 1, origen: 'Aquitania Pueblo', destino: 'La Capilla', hora: '2:30 PM', cupos: 4, tarifa: '$2.500' },
    { id: 2, origen: 'Playa Blanca', destino: 'Plaza Principal De Tota', hora: '4:30 PM', cupos: 4, tarifa: '$2.500' },
  ];

  const accederViaje = (origen, destino) => {
    setMensajeAlerta(`Cupo solicitado: ${origen} hasta ${destino} `);
  };

  return {
    destinos,
    accederViaje,
    mensajeAlerta,
  };
}

export default useExplorar;