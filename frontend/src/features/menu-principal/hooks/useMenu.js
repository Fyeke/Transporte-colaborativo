import { useState, useEffect } from 'react';

function useMenu() {
  const [horaActual, setHoraActual] = useState('');

  useEffect(() => {
    const actualizarReloj = () => {
      const ahora = new Date();
      const horaFormateada = ahora.toLocaleTimeString('es-CO', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setHoraActual(horaFormateada.toUpperCase());
    };

    actualizarReloj();
    const intervalo = setInterval(actualizarReloj, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return {
    horaActual,
  };
}

export default useMenu;