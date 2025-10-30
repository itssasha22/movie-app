import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovie, imageBaseUrl } from '../services/moviesApi';
import { useAuth } from '../contexts/AuthContext';

const FALLBACK_IMAGE = 'https://via.placeholder.com/300x450?text=No+Image';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user, favorites, toggleFavorite } = useAuth();
  const movieId = Number(id) || 0;
  const isFavorite = favorites.some((fav) => fav.id === movieId);

  useEffect(() => {
    const fetchMovie = async () => {
      if (!id) {
        setError('Invalid movie ID.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await getMovie(id);
        setMovie(data);
      } catch (err) {
        console.error('Failed to fetch movie:', err);
        setError('Failed to load movie details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  // Loading State
  if (loading) {
    return <MovieDetailsSkeleton />;
  }

  // Error State
  if (error) {
    return <ErrorMessage message={error} />;
  }

  // Not Found
  if (!movie) {
    return <NotFoundMessage />;
  }

  const posterUrl = movie.poster_path
    ? `${imageBaseUrl}w500${movie.poster_path}`
    : FALLBACK_IMAGE;

  const backdropUrl = movie.backdrop_path
    ? `${imageBaseUrl}w1280${movie.backdrop_path}`
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Backdrop */}
      {backdropUrl && (
        <div className="relative h-96 md:h-[500px] overflow-hidden">
          <img
            src={backdropUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden -mt-32 md:-mt-48 relative z-10">
          <div className="flex flex-col md:flex-row">
            {/* Poster */}
            <div className="md:w-1/3 p-4 md:p-0">
              <img
                src={posterUrl}
                alt={`Poster for ${movie.title}`}
                className="w-full rounded-lg shadow-md object-cover"
                loading="lazy"
              />
            </div>

            {/* Details */}
            <div className="md:w-2/3 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {movie.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                  <span className="hidden md:inline">•</span>
                  <span>{movie.runtime} min</span>
                  <span className="hidden md:inline">•</span>
                  <span className="flex items-center">
                    Rating: {movie.vote_average?.toFixed(1) || 'N/A'}
                  </span>
                </div>

                {/* Genres */}
                {movie.genres && movie.genres.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {movie.genres.map((genre) => (
                      <span
                        key={genre.id}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                {/* Overview */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Overview
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {movie.overview || 'No overview available.'}
                  </p>
                </div>
              </div>

              {/* Favorite Button */}
              {user && (
                <button
                  onClick={() => toggleFavorite(movie)}
                  className={`mt-6 w-full md:w-auto px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                    isFavorite
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                  aria-label={
                    isFavorite ? 'Remove from favorites' : 'Add to favorites'
                  }
                >
                  {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Skeleton Loader
function MovieDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="container mx-auto max-w-5xl">
        <div className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3">
              <div className="bg-gray-300 rounded-lg h-96"></div>
            </div>
            <div className="md:w-2/3 space-y-4">
              <div className="h-8 bg-gray-300 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 rounded w-1/2"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded w-5/6"></div>
              </div>
              <div className="h-10 bg-gray-300 rounded w-40"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Error Message
function ErrorMessage({ message }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center">
        <p className="text-red-600 text-lg">{message}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    </div>
  );
}

// Not Found
function NotFoundMessage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center">
        <p className="text-gray-700 text-xl">Movie not found.</p>
      </div>
    </div>
  );
}