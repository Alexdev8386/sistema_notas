import PropTypes from 'prop-types'
import './NotaItem.css'

const NotaItem = ({ nota, eliminar_nota }) => {
  return (
    <div className="nota-item">
      <div className="nota-contenido">
        <p className="nota-texto">{nota.contenido}</p>
        <span className="nota-fecha">{nota.fecha_creacion}</span>
      </div>
      <button
        className="boton-eliminar"
        onClick={() => eliminar_nota(nota.id)}
        aria-label="Eliminar nota"
      >
        ✕
      </button>
    </div>
  )
}

NotaItem.propTypes = {
  nota: PropTypes.shape({
    id: PropTypes.number.isRequired,
    contenido: PropTypes.string.isRequired,
    fecha_creacion: PropTypes.string.isRequired,
  }).isRequired,
  eliminar_nota: PropTypes.func.isRequired,
}

export default NotaItem
