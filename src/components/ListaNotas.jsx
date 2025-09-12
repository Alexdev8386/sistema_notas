import PropTypes from 'prop-types'
import NotaItem from './NotaItem'
import './ListaNotas.css'

const ListaNotas = ({ lista_notas, eliminar_nota }) => {
  if (lista_notas.length === 0) {
    return (
      <div className="lista-vacia">
        <p className="mensaje-vacio">No hay notas aún</p>
        <p className="submensaje-vacio">
          Agrega tu primera nota para comenzar
        </p>
      </div>
    )
  }

  return (
    <div className="contenedor-lista">
      <h2 className="titulo-lista">
        Mis Notas ({lista_notas.length})
      </h2>
      <div className="lista-notas">
        {lista_notas.map((nota) => (
          <NotaItem
            key={nota.id}
            nota={nota}
            eliminar_nota={eliminar_nota}
          />
        ))}
      </div>
    </div>
  )
}

ListaNotas.propTypes = {
  lista_notas: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      contenido: PropTypes.string.isRequired,
      fecha_creacion: PropTypes.string.isRequired,
    })
  ).isRequired,
  eliminar_nota: PropTypes.func.isRequired,
}

export default ListaNotas
