function CampoTexto({etiqueta,tipo = 'text',identificador,valor,alCambiar,marcador = '',estadoValidacion = '',
}) 

{
  return (
    <div className="campo-texto">
      <label htmlFor={identificador}>{etiqueta}</label>
      <div className="campo-texto-contenedor">
        <input id={identificador} type={tipo} value={valor} onChange={alCambiar} placeholder={marcador} className={`campo-texto-entrada ${estadoValidacion}`}/>
        
        {estadoValidacion === 'valido' && (
          <span className="icono-valido">✓</span>
        )}
        {estadoValidacion === 'invalido' && (
          <span className="icono-invalido">!</span>
        )}
      </div>
    </div>
  );
}

export default CampoTexto;
