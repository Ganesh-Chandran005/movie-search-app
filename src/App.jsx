import { useState, useEffect } from 'react';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('Avengers'); // Default startup search
  const [query, setQuery] = useState('Avengers');
  const [loading, setLoading] = useState(false);

  const API_KEY = "21005584"; 

  useEffect(() => {
    async function searchMovies() {
      if (!query) return;
      setLoading(true);
      try {
        const response = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
        const data = await response.json();
        if (data.Search) {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
      } catch (error) {
        console.error("Error fetching movie data:", error);
      } finally {
        setLoading(false);
      }
    }
    searchMovies();
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setQuery(searchTerm);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Movie Library Search</h1>
        <form onSubmit={handleSearchSubmit} className="search-form">
          <input 
            type="text" 
            placeholder="Search for movies (e.g., Batman, Star Wars)..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </header>

      {loading ? (
        <div className="message">Searching the library database...</div>
      ) : (
        <div className="movies-grid">
          {movies.length === 0 ? (
            <div className="message" style={{ gridColumn: '1 / -1' }}>No movies found matching your search term.</div>
          ) : (
            movies.map((movie) => (
              <div key={movie.imdbID} className="movie-card">
                <div className="poster-wrapper">
                  <img 
                    src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"} 
                    alt={movie.Title} 
                    className="movie-poster"
                  />
                </div>
                <div className="movie-info">
                  <div className="movie-title" title={movie.Title}>{movie.Title}</div>
                  <div className="movie-year">📅 {movie.Year}</div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}