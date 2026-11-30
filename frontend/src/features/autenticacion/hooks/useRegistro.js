import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function useRegistro() {
  const [rolRegistro, setRolRegistro] = useState('Pasajero');
  const [mensajeAlerta, setMensajeAlerta] = useState('');
  const [esValido, setEsValido] = useState(false);
  const [seIntentoEnviar, setSeIntentoEnviar] = useState(false);

  const navegar = useNavigate();

  
  const [datosRegistro, setDatosRegistro] = useState({
    nombre: '',
    apellido: '',
    placa: '',
    tipoIdentidad: '',
    identificacion: '',
    correo: '',
    fechaNacimiento: '',
    numeroTelefono: '',
    contrasenia: '',
  });

  const actualizarCampo = (campo, valor) => {
    setDatosRegistro({ ...datosRegistro, [campo]: valor });
  };

  const seleccionarRolRegistro = (nuevoRol) => {
  setRolRegistro(nuevoRol);
  setDatosRegistro({
    nombre: '',
    apellido: '',
    tipoIdentidad: '',
    identificacion: '',
    correo: '',
    fechaNacimiento: '',
    numeroTelefono: '',
    contrasenia: '',
    placa: '',
  });
  setMensajeAlerta('');
  setEsValido(false);
  setSeIntentoEnviar(false);
};


  const validarRegistro = (evento) => {
    evento.preventDefault();
    setSeIntentoEnviar(true);

  if (rolRegistro === 'Conductor' && datosRegistro.placa.trim().length !== 6) {
  setEsValido(false);
  setMensajeAlerta('! La placa debe tener exactamente 6 caracteres !');
  return;
  }
    if (
      !datosRegistro.nombre ||
      !datosRegistro.apellido ||
      !datosRegistro.tipoIdentidad ||
      !datosRegistro.identificacion ||
      !datosRegistro.correo ||
      !datosRegistro.fechaNacimiento ||
      !datosRegistro.numeroTelefono ||
      !datosRegistro.contrasenia
    ) {
      setEsValido(false);
      setMensajeAlerta('! Todos los campos son obligatorios !');
      return;
    }

    if (datosRegistro.contrasenia.length < 6) {
      setEsValido(false);
      setMensajeAlerta('! La contraseña debe tener mínimo 6 caracteres !');
      return;
    }

    navegar('/menu');
  };

  return {
    rolRegistro,
    seleccionarRolRegistro,
    datosRegistro,
    actualizarCampo,
    mensajeAlerta,
    esValido,
    validarRegistro,
    seIntentoEnviar,
  };
}

export default useRegistro;