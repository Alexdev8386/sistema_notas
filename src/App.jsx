import FormularioNota from './components/FormularioNota'
import ListaNotas from './components/ListaNotas'
import { useGestionNotas } from './hooks/useGestionNotas'
import './App.css'

function App() {
  const {
    lista_notas,
    contenido_nueva_nota,
    agregar_nota,
    eliminar_nota,
    cambiar_contenido_nota
  } = useGestionNotas()

  return (
    <div className="aplicacion">
      <header className="cabecera-aplicacion">
        <h1 className="titulo-principal">Notas Rápidas</h1>
        <p className="subtitulo">Organiza tus ideas de forma simple</p>
      </header>
      
      <main className="contenedor-principal">
        <FormularioNota
          valor_textarea={contenido_nueva_nota}
          cambiar_valor_textarea={cambiar_contenido_nota}
          agregar_nota={agregar_nota}
        />
        
        <ListaNotas
          lista_notas={lista_notas}
          eliminar_nota={eliminar_nota}
        />
      </main>
    </div>
  )
}

export default App
