// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import { getPopularMovies } from '../services/moviesApi';
import MovieGrid from '../components/MovieGrid';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPopularMovies()
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-center py-12">Loading movies...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Popular Movies</h1>
      <MovieGrid movies={movies} />
    </div>
  );
}