import { useState } from 'react';

function useNotificacion() {
  const [mensajeAlerta, setMensajeAlerta] = useState('');

  const [notificaciones, setNotificaciones] = useState([
    {id: 1,titulo: 'Cupo Confirmado',detalle: 'Carlos Ramírez aceptó tu solicitud para Aquitania Pueblo hasta La Capilla 2:30 PM.',hora: 'Hace 5 min',},
    {id: 2,titulo: 'Recordatorio de Salida',detalle: 'Tu viaje hacia Plaza Principal De Tota sale hoy a las 4:30 PM.',hora: 'Hace 20 min',},
  ]);

  const limpiarNotificaciones = () => {
    setNotificaciones([]);
    setMensajeAlerta('notificaciones limpia');
  };

  return {
    notificaciones,
    limpiarNotificaciones,
    mensajeAlerta,
  };
}

export default useNotificacion;