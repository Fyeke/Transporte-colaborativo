function Boton({ texto, tipo ='button', alHacerClic , variante = 'primario', esDeshabilitado = false})  {
  
return (
  <button type={tipo} onClick={alHacerClic} disabled ={esDeshabilitado} className={`boton boton-${variante}`}>{texto}</button>
);

}

export default Boton;