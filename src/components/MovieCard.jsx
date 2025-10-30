// src/components/MovieCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { imageBaseUrl } from '../services/moviesApi';
import { useAuth } from '../contexts/AuthContext'

const FALLBACK = 'https://via.placeholder.com/300x450?text=No+Image';

export default function MovieCard({ movie }) {
  const { user, toggleFavorite, favorites } = useAuth();
  const isFavorite = (favorites?.some((f) => f.id === movie.id))|| false;
  const poster = movie.poster_path ? `${imageBaseUrl}${movie.poster_path}` : FALLBACK;

  return (
    <div className="movie group">
      <Link to={`/movie/${movie.id}`}>
        <img src={poster} alt={movie.title} />
      </Link>

      <div className="info">
        <h3>{movie.title}</h3>
        <span className={`tag ${movie.vote_average >= 8 ? 'bg-green-600' : movie.vote_average >= 6 ? 'bg-yellow-600' : 'bg-red-600'} text-white px-2 py-1 rounded text-xs`}>
          {movie.vote_average.toFixed(1)}
        </span>
      </div>

      {user && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(movie);
          }}
          className={`absolute top-2 right-2 p-2 rounded-full ${isFavorite ? 'bg-red-500' : 'bg-white/80'} text-white`}
        >
          {isFavorite ? 'Heart' : 'Heart Outline'}
        </button>
      )}

      <div className="movie-over">
        <h2>Overview</h2>
        <p>{movie.overview || 'No overview available.'}</p>
      </div>
    </div>
  );
}