import './App.css'
import MovieByTitle from './components/MovieByTitle'
import Movies from './components/Movies'

function App() {

  return (
    <main>
      <Movies />
      <MovieByTitle title={"Gully Boy"} />
    </main>
  )
}

export default App
