function Boton({ texto, tipo ='button', alHacerClic , variante = 'primario', estaDeshabilitado = false})  {
  
return (
  <button type={tipo} onClick={alHacerClic} disabled ={estaDeshabilitado} className={`boton boton-${variante}`}>{texto}</button>
);

}

export default Boton;