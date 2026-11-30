import { useState } from 'react';

function useRecuperar() {
  const [correo, setCorreo] = useState('');
  const [mensajeAlerta, setMensajeAlerta] = useState('');
  const [esValido, setEsValido] = useState(false);

  const validarRecuperacion = (evento) => {
    evento.preventDefault();

    if (correo.trim() === '' || !correo.includes('@')) {
      setEsValido(false);
      setMensajeAlerta('! Ingresa un correo electrónico válido !');
      return;
    }

    setEsValido(true);
    setMensajeAlerta('Hemos enviado un enlace de recuperación a tu correo ✓');

  };

  return {
    correo,
    setCorreo,
    mensajeAlerta,
    esValido,
    validarRecuperacion,
  };
}

export default useRecuperar;