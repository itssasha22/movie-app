import React, { useEffect, useState } from "react";
import Movie from "./components/Movie";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const FEATURED_API = `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&page=1`;
const SEARCH_API   = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=`;

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load featured movies on mount
  useEffect(() => {
    fetchMovies(FEATURED_API);
  }, []);

  const fetchMovies = async (url) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMovies(data.results ?? []);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      fetchMovies(SEARCH_API + encodeURIComponent(searchTerm.trim()));
      setSearchTerm("");
    }
  };

  const handleChange = (e) => setSearchTerm(e.target.value);

  return (
    <>
      <header className="bg-gray-800 p-4">
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <input
            className="w-full px-4 py-2 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="search"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={handleChange}
          />
        </form>
      </header>

      <main className="container mx-auto py-8">
        {loading && <p className="text-center">Loading…</p>}
        {error && <p className="text-center text-red-600">Error: {error}</p>}

        {!loading && !error && movies.length === 0 && (
          <p className="text-center text-gray-600">No movies found.</p>
        )}

        <div className="movie-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <Movie key={movie.id} {...movie} />
          ))}
        </div>
      </main>
    </>
  );
}

export default App;