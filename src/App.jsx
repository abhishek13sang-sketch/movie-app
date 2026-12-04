import { useState } from 'react';
import './App.css';

function App() {

  const [search, setsearch] = useState("");
  const [result, setresult] = useState([]);
  const [error, seterror] = useState("");
  const [loading, setloading] = useState(false);

  async function searchmovie(e) {
    e.preventDefault();

    if (!search.trim()) return;

    setloading(true);
    seterror("");
    setresult([]);

    const apikey = "7f31bbd7";

    const url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;

    try {
      const res = await fetch(url);
      
      const data = await res.json();

      if (data.Response === "False") {
        throw new Error("Movie not found");
      }

      setresult(data.Search);

    } catch (err) {
      seterror(err.message);
    } finally {
      setloading(false);
    }
  }

  return (
    <div className="container">

      <h1>Movie Search App</h1>

      <form onSubmit={searchmovie}>

        <input
          type="search"
          value={search}
          onChange={(e) => setsearch(e.target.value)}
          placeholder="Search movie..."
        />

        <button type="submit">Search</button>

      </form>

      {loading && <p>Loading...</p>}

      {error && <p className="error">{error}</p>}

      <div className="movie-List">

        {result.map((movie) => (

          <div className="movie" key={movie.imdbID}>

            <img
              src={movie.Poster !== "N/A"
                ? movie.Poster
                : "https://placehold.co/300x400?text=No+Poster"}
              alt={movie.Title}
            />

            <h2>{movie.Title}</h2>

            <p>Year: {movie.Year}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;