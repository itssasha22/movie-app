import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { discoverByGenres, imageBaseUrl } from '../services/moviesApi';
import { Link } from 'react-router-dom';

const FALLBACK_IMAGE = 'https://via.placeholder.com/300x450?text=No+Image';

export default function Recommendation() {
  const { user } = useAuth();
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      const genres = user.preferredGenres;
      if (!genres || !Array.isArray(genres) || genres.length === 0) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const movies = await discoverByGenres(genres);
        setRecommended(movies.slice(0, 10)); // Limit to 10
      } catch (err) {
        console.error('Failed to fetch recommendations:', err);
        setError('Failed to load recommendations.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [user]);

  // Show nothing if no user or no genres
  if (!user || !user.preferredGenres?.length) return null;

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Recommended for You
      </h2>

      {loading && <RecommendationSkeleton />}
      {error && <p className="text-red-600 text-center">{error}</p>}

      {!loading && !error && recommended.length === 0 && (
        <p className="text-gray-500 text-center">No recommendations yet.</p>
      )}

      {!loading && recommended.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {recommended.map((movie) => (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              className="group block bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              <img
                src={
                  movie.poster_path
                    ? `${imageBaseUrl}w500${movie.poster_path}`
                    : FALLBACK_IMAGE
                }
                alt={movie.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="p-3">
                <h3 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600">
                  {movie.title}
                </h3>
                {movie.vote_average > 0 && (
                  <p className="text-xs text-yellow-600 mt-1">
                    Rating: {movie.vote_average.toFixed(1)}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// Skeleton Loader
function RecommendationSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {[...Array(10)].map((_, i) => (
        <div
          key={i}
          className="bg-gray-200 rounded-lg animate-pulse"
          style={{ height: '20rem' }}
        >
          <div className="h-64 bg-gray-300 rounded-t-lg"></div>
          <div className="p-3 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-4/5"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}