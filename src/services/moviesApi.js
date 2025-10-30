// src/services/moviesApi.js
const API_KEY = 'eef0861d5a1a832b4ab2c55f115644fd';

// -------------------------------------------------------------------
// Helper – build a URL with the key (so we don’t repeat it everywhere)
const buildUrl = (path, query = '') => {
  const base = "https://api.themoviedb.org/3";
  const key = `api_key=${API_KEY}`;  
  const q = query ? `&${query}` : '';
  return `${base}${path}?${key}${q}`;
};
// -------------------------------------------------------------------
// Generic fetch wrapper – centralises error handling
// -------------------------------------------------------------------
const fetchTMDB = async (url) => {
  console.log(url)
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.status_message || `HTTP ${res.status}`);
  }
  return res.json();
};


// -------------------------------------------------------------------
// Public API functions
// -------------------------------------------------------------------

export async function getPopularMovies(page = 1) {
  const url = buildUrl('/movie/popular', `page=${page}`);
  const data = await fetchTMDB(url);
  return data.results ?? [];
}

export async function discoverByGenres(genres) {
  if (!genres?.length) return [];
  const genreString = genres.join(',');
  const url = buildUrl('/discover/movie', `with_genres=${genreString}`);
  const data = await fetchTMDB(url);
  return data.results ?? [];
}

export async function searchMovies(query) {
  if (!query?.trim()) return [];
  const url = buildUrl(
    '/search/movie',
    `query=${encodeURIComponent(query.trim())}`
  );
  const data = await fetchTMDB(url);
  return data.results ?? [];
}

export async function getMovie(movieId) {
  const url = buildUrl(
    `/movie/${movieId}`,
    'append_to_response=credits,reviews'
  );
  return fetchTMDB(url);
}

export async function getGenres() {
  const url = buildUrl('/genre/movie/list');
  const data = await fetchTMDB(url);
  return data.genres ?? [];
}

// -------------------------------------------------------------------
// Image base URL (used by components)
// -------------------------------------------------------------------
export const imageBaseUrl = 'https://image.tmdb.org/t/p/w500';  