import { useState, useEffect } from 'react'
import { 
  obtener_fecha_actual, 
  generar_id_unico, 
  validar_contenido_nota 
} from '../utils/helpers'

export const useGestionNotas = () => {
  const [lista_notas, establecer_lista_notas] = useState(() => {
    const notas_guardadas = localStorage.getItem('notas')
    return notas_guardadas ? JSON.parse(notas_guardadas) : []
  })
  const [contenido_nueva_nota, establecer_contenido_nueva_nota] = useState('')

  useEffect(() => {
    localStorage.setItem('notas', JSON.stringify(lista_notas))
  }, [lista_notas])

  const agregar_nota = () => {
    if (!validar_contenido_nota(contenido_nueva_nota)) {
      return
    }

    const nueva_nota = {
      id: generar_id_unico(),
      contenido: contenido_nueva_nota.trim(),
      fecha_creacion: obtener_fecha_actual()
    }

    establecer_lista_notas(notas_anteriores => [nueva_nota, ...notas_anteriores])
    establecer_contenido_nueva_nota('')
  }

  const eliminar_nota = (id_nota) => {
    establecer_lista_notas(notas_anteriores => 
      notas_anteriores.filter(nota => nota.id !== id_nota)
    )
  }

  const cambiar_contenido_nota = (nuevo_contenido) => {
    establecer_contenido_nueva_nota(nuevo_contenido)
  }

  return {
    lista_notas,
    contenido_nueva_nota,
    agregar_nota,
    eliminar_nota,
    cambiar_contenido_nota
  }
}
