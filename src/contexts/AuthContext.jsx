

import React, { createContext, useContext, useState, useCallback } from 'react';
import { getFromStorage, saveToStorage } from '../utils/storage';

const AuthContext = createContext(undefined);

// Provider
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getFromStorage('authUser', null));

  const signup = useCallback(({ username, password }) => {
    const users = getFromStorage('users', []);
    if (users.some(u => u.username === username)) {
      throw new Error('User already exists');
    }
    const newUser = { username, password, favorites: [], preferredGenres: [] };
    users.push(newUser);
    saveToStorage('users', users);
    setUser(newUser);
    saveToStorage('authUser', newUser);
  }, []);

  const login = useCallback(({ username, password }) => {
    const users = getFromStorage('users', []);
    const found = users.find(u => u.username === username && u.password === password);
    if (!found) throw new Error('Invalid credentials');
    setUser(found);
    saveToStorage('authUser', found);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    saveToStorage('authUser', null);
  }, []);

  const toggleFavorite = useCallback((movie) => {
    if (!user) return;
    const exists = user.favorites.some(f => f.id === movie.id);
    const newFavorites = exists
      ? user.favorites.filter(f => f.id !== movie.id)
      : [...user.favorites, movie];
    const updated = { ...user, favorites: newFavorites };
    setUser(updated);
    saveToStorage('authUser', updated);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, toggleFavorite }}>
      {children}
    </AuthContext.Provider>
  );
}

// CORRECT NAMED EXPORT
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// Optional: Protected Route
export function RequireAuth({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}