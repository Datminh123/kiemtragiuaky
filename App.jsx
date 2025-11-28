import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BANNER from './components/BANNER'
import LISTFILM from './components/LISTFILM'
import data from './data'
import HEADER from './components/HEADER'

function App() {
 const [selectedMovie, setSelectedMovie] = useState(data.data[0]);

  const handleSelectMovie = (movie) => {
    setSelectedMovie(movie);
  };

  return (
    <div className="App">
      <HEADER />
      <main className="main">
        <section className="explore">
          <h2 className="explore-title">Explore</h2>
          <p className="explore-subtitle">What are you gonna watch today?</p>
          <BANNER movie={selectedMovie} />
        </section>
        <section className="new-release">
          <h2 className="section-title">New Release</h2>
          <LISTFILM movies={data.data} onSelectMovie={handleSelectMovie} />
        </section>
      </main>
    </div>
  );
}

export default App
