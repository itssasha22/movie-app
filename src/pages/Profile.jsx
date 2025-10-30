// src/pages/Profile.jsx
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import MovieGrid from '../components/MovieGrid';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Hi, {user.username}!</h1>
      <p className="text-gray-400 mb-8">Your favorite movies</p>

      {user.favorites.length > 0 ? (
        <MovieGrid movies={user.favorites} />
      ) : (
        <p className="text-center text-gray-500 py-12">
          No favorites yet. Start adding!
        </p>
      )}
    </div>
  );
}