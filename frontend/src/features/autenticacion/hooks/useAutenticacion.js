import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function useAutenticacion() {
  const navegar = useNavigate();

  const [rolSeleccionado, setRolSeleccionado] = useState('Usuario');
  const [usuario, setUsuario] = useState('');
  const [contrasenia, setContrasenia] = useState('');
  const [debeRecordar, setDebeRecordar] = useState(false);
  const [mensajeAlerta, setMensajeAlerta] = useState('');
  const [esValido, setEsValido] = useState(false);

  const seleccionarRol = (nuevoRol) => {
    setRolSeleccionado(nuevoRol);
    setMensajeAlerta('');
    setUsuario('');
    setContrasenia('');
  };

  const validarInicioSesion = (evento) => {
    evento.preventDefault();

    if (usuario.trim() === '' || contrasenia === '') {
      setEsValido(false);
      setMensajeAlerta('! Datos de entrada no validos !');
      return;
    }

    if (contrasenia.length < 6) {
      setEsValido(false);
      setMensajeAlerta('! La contraseña debe tener mínimo 6 caracteres !');
      return;
    }
    
    navegar('/menu');
  };

  return {
    rolSeleccionado,
    seleccionarRol,
    usuario,
    setUsuario,
    contrasenia,
    setContrasenia,
    debeRecordar,
    setDebeRecordar,
    mensajeAlerta,
    esValido,
    validarInicioSesion,
  };
}

export default useAutenticacion;