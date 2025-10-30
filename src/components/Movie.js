import React from 'react';

const IMG_API = "https://image.tmdb.org/t/p/w1280";
const FALLBACK_IMAGE = "https://via.placeholder.com/400x600?text=No+Image";

const Movie = ({ title, poster_path, overview, vote_average }) => {
  const posterUrl = poster_path
    ? `${IMG_API}${poster_path}`
    : FALLBACK_IMAGE;

  return (
    <div className="movie group relative overflow-hidden rounded-lg shadow-lg bg-white hover:shadow-2xl transition-all duration-300">
      <img
        src={posterUrl}
        alt={title}
        className="w-full h-auto object-cover"
        loading="lazy"
      />

      <div className="movie-info p-4 flex justify-between items-center bg-gradient-to-t from-black/70 to-transparent absolute bottom-0 left-0 right-0 text-white">
        <h3 className="text-lg font-semibold truncate">{title}</h3>
        <span
          className={`tag px-2 py-1 rounded text-sm font-medium text-white ${
            vote_average >= 8
              ? "bg-green-600"
              : vote_average >= 6
              ? "bg-orange-500"
              : "bg-red-600"
          }`}
        >
          {vote_average.toFixed(1)}
        </span>
      </div>

      {/* Hover Overview */}
      <div className="movie-over absolute inset-0 bg-black bg-opacity-90 text-white p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex flex-col justify-center">
        <h2 className="text-xl font-bold mb-2">Overview</h2>
        <p className="text-sm line-clamp-6">
          {overview || "No overview available."}
        </p>
      </div>
    </div>
  );
};

export default Movie;