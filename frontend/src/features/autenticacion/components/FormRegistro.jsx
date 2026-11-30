import CampoTexto from "../../../components/ui/CampoTexto";
import Boton from "../../../components/ui/Boton";


function FormRegistro({datosRegistro,actualizarCampo,mensajeAlerta,esValido,validarRegistro,alVolver, seIntentoEnviar,rolRegistro,}){
    return( 
    
    <form className="formulario-registro" onSubmit={validarRegistro} noValidate>

            {mensajeAlerta && (
            <p className={esValido ? 'mensaje-exito' : 'mensaje-error'}>
            {mensajeAlerta}
            </p>
         )}

            <CampoTexto 
            etiqueta="Nombre"
            tipo="text"
            identificador="nombre-registro"
            valor={datosRegistro.nombre}
            alCambiar={(evento) => actualizarCampo('nombre', evento.target.value)}
             estadoValidacion={!seIntentoEnviar? '': datosRegistro.nombre.length >= 4 ? 'valido' : 'invalido'}
            />

           

            <CampoTexto
            etiqueta="Apellido"
            tipo="text"
            identificador="apellido-registro"
            valor={datosRegistro.apellido}
            alCambiar={(evento) => actualizarCampo('apellido', evento.target.value)}
             estadoValidacion={ !seIntentoEnviar ? '': datosRegistro.apellido.length >= 8 ? 'valido' : 'invalido'}
            />
            {rolRegistro === 'Conductor' && (
            <CampoTexto
            etiqueta="Placa"
            tipo="text"
            identificador="placa-registro"
            valor={datosRegistro.placa}
            alCambiar={(evento) => actualizarCampo('placa', evento.target.value.slice(0, 6))}
            estadoValidacion={!seIntentoEnviar ? '' : datosRegistro.placa.length === 6 ? 'valido' : 'invalido'}
            />
            )}



        <div className="campo-texto">
        <label htmlFor="tipo-registro">Tipo Identidad</label>
    <div className="campo-texto-contenedor">
            <select
                id="tipo-registro"
                value={datosRegistro.tipoIdentidad}
                onChange={(evento) => actualizarCampo('tipoIdentidad', evento.target.value)}
                className="campo-texto-entrada"
            >
                <option value="">Selecciona una opción...</option>
                <option value="CC">Cédula de Ciudadanía (CC)</option>
                <option value="TI">Tarjeta de Identidad (TI)</option>
                <option value="CE">Cédula de Extranjería (CE)</option>
            </select>

                {seIntentoEnviar && datosRegistro.tipoIdentidad !== '' && (
                <span className="icono-valido">✓</span>
            )}
                {seIntentoEnviar && datosRegistro.tipoIdentidad == '' && (
                <span className="icono-invalido">!</span>
            )}
        </div>
    </div>

            <CampoTexto
            etiqueta="Identificacion"
            tipo="text"
            identificador="identificacion-registro"
            valor={datosRegistro.identificacion}
            alCambiar={(evento) => actualizarCampo('identificacion', evento.target.value)}
             estadoValidacion={!seIntentoEnviar ? '':datosRegistro.identificacion.length >= 7 ? 'valido' : 'invalido'}
            />
            <CampoTexto
            etiqueta="Correo Electronico"
            tipo="email"
            identificador="correo-registro"
             valor={datosRegistro.correo }
            alCambiar={(evento) => actualizarCampo('correo', evento.target.value)}
             estadoValidacion={!seIntentoEnviar? '': datosRegistro.correo.includes('@')? 'valido': 'invalido'}
            />
            
            <CampoTexto
            etiqueta="Nacimiento"
            tipo="date"
            identificador="nacimiento-registro"
             valor={datosRegistro.fechaNacimiento}
            alCambiar={(evento) => actualizarCampo('fechaNacimiento', evento.target.value)}
             estadoValidacion={!seIntentoEnviar ? '':datosRegistro.fechaNacimiento === '' ?  'invalido': 'valido'}
            />

            <CampoTexto
            etiqueta="Numero"
            tipo="text"
            identificador="numero-registro"
             valor={datosRegistro.numeroTelefono }
            alCambiar={(evento) => actualizarCampo('numeroTelefono', evento.target.value)}
             estadoValidacion={!seIntentoEnviar ? '':datosRegistro.numeroTelefono.length >= 10 ? 'valido' : 'invalido'}
            />

            <CampoTexto
            etiqueta="Contraseña"
            tipo="password"
            identificador="contrasena-registro"
             valor={datosRegistro.contrasenia}
            alCambiar={(evento) => actualizarCampo('contrasenia', evento.target.value)}
             estadoValidacion={!seIntentoEnviar ? '':datosRegistro.contrasenia.length >= 6 ? 'valido' : 'invalido'}
            />

            <div className="acciones-registro">
            <Boton 
            tipo = "button" 
            texto ="Volver"
            variante = "secundario"
            alHacerClic={alVolver}
            />

            <Boton
            tipo = "submit" 
            texto ="Registrar"
            variante = "primario"
            />
            </div>
        </form>
    );
}
export default FormRegistro;