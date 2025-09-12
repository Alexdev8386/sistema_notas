import PropTypes from 'prop-types'
import './FormularioNota.css'

const FormularioNota = ({ 
  valor_textarea, 
  cambiar_valor_textarea, 
  agregar_nota 
}) => {
  const manejar_envio = (evento) => {
    evento.preventDefault()
    agregar_nota()
  }

  const esta_vacio = !valor_textarea.trim()

  return (
    <form onSubmit={manejar_envio} className="formulario-nota">
      <div className="contenedor-textarea">
        <textarea
          className="textarea-nota"
          value={valor_textarea}
          onChange={(evento) => cambiar_valor_textarea(evento.target.value)}
          placeholder="Escribe tu nota aquí..."
          rows="4"
          maxLength="500"
        />
        <div className="contador-caracteres">
          {valor_textarea.length}/500
        </div>
      </div>
      <button
        type="submit"
        className={`boton-agregar ${esta_vacio ? 'deshabilitado' : ''}`}
        disabled={esta_vacio}
      >
        Agregar Nota
      </button>
    </form>
  )
}

FormularioNota.propTypes = {
  valor_textarea: PropTypes.string.isRequired,
  cambiar_valor_textarea: PropTypes.func.isRequired,
  agregar_nota: PropTypes.func.isRequired,
}

export default FormularioNota
