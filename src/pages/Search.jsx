import React, { useState } from 'react';
import { searchMovies } from '../services/moviesApi';
import MovieGrid from '../components/MovieGrid';


export default function Search() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();

    // Prevent empty search
    if (!query.trim()) {
      setError('Please enter a movie title.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const results = await searchMovies(query.trim());
      setMovies(results || []);
    } catch (err) {
      console.error('Search failed:', err);
      setError('Failed to search movies. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Search Movies</h1>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-2 max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="Search for movies, actors, genres..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus
          />
          <button
            type="submit"
            disabled={loading}
            className={`px-6 py-3 rounded-lg font-medium text-white transition-colors ${
              loading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
            }`}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && <SearchSkeleton />}

      {/* Results */}
      {!loading && !error && movies.length > 0 && (
        <div>
          <p className="text-lg text-gray-600 mb-4">
            Found {movies.length} result{movies.length !== 1 ? 's' : ''} for "{query}"
          </p>
          <MovieGrid movies={movies} />
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && movies.length === 0 && query && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">
            No movies found for "{query}"
          </p>
          <p className="mt-2 text-gray-500">
            Try searching with different keywords.
          </p>
        </div>
      )}

      {/* Initial State */}
      {!loading && !query && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">Start typing to search for movies...</p>
        </div>
      )}
    </div>
  );
}

// Skeleton Loader
function SearchSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {[...Array(10)].map((_, i) => (
        <div
          key={i}
          className="bg-gray-200 rounded-lg shadow animate-pulse"
          style={{ height: '28rem' }}
        >
          <div className="h-64 bg-gray-300 rounded-t-lg"></div>
          <div className="p-4 space-y-3">
            <div className="h-5 bg-gray-300 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}