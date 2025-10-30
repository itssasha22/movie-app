// src/components/MovieGrid.jsx
import React, { useRef } from 'react';
import MovieCard from './MovieCard';

export default function MovieGrid({ movies, loadMore, hasMore, isLoading }) {
  const observer = useRef();

  const lastMovieRef = React.useCallback(
    (node) => {
      if (isLoading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMore();
        }
      });
      if (node) observer.current.observe(node);
    },
    [isLoading, hasMore, loadMore]
  );

  return (
    <div className="movie-container">
      {movies.map((movie, i) => (
        <div
          key={movie.id}
          ref={i === movies.length - 1 ? lastMovieRef : null}
        >
          <MovieCard movie={movie} />
        </div>
      ))}

      {/* Skeleton Loader */}
      {isLoading &&
        [...Array(5)].map((_, i) => (
          <div key={`skeleton-${i}`} className="movie">
            <div className="h-64 skeleton"></div>
            <div className="p-3 space-y-2">
              <div className="h-4 skeleton w-3/4"></div>
              <div className="h-3 skeleton w-1/2"></div>
            </div>
          </div>
        ))}
    </div>
  );
}