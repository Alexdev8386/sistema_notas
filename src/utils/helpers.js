export const obtener_fecha_actual = () => {
  return new Date().toLocaleString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const generar_id_unico = () => {
  return Date.now() + Math.random()
}

export const validar_contenido_nota = (contenido) => {
  return contenido && contenido.trim().length > 0
}
