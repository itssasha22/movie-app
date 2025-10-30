// src/services/moviesApi.js
// ---------------------------------------------------------------
// 1. CONFIG
// ---------------------------------------------------------------
const API_KEY = 'eef0861d5a1a832b4ab2c55f115644fd';
const BASE_URL = 'https://api.themoviedb.org/3';

// ---------------------------------------------------------------
// 2. HELPERS
// ---------------------------------------------------------------
const buildUrl = (path, query = '') => {
  const q = query ? `&${query}` : '';
  return `${BASE_URL}${path}?api_key=${API_KEY}${q}`;
};

const fetchTMDB = async (url) => {
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.status_message || `HTTP ${res.status}`);
  }
  return res.json();
};

// ---------------------------------------------------------------
// 3. PUBLIC API
// ---------------------------------------------------------------

/** Popular movies – supports pagination */
export async function getPopularMovies(page = 1) {
  const url = buildUrl('/movie/popular', `page=${page}`);
  const data = await fetchTMDB(url);
  return data.results ?? [];
}

/** Featured (most popular, descending) – also paginated */
export async function fetchFeaturedMovies(page = 1) {
  const url = buildUrl('/discover/movie', `sort_by=popularity.desc&page=${page}`);
  const data = await fetchTMDB(url);
  return data.results ?? [];
}

/** Discover movies by genre IDs */
export async function discoverByGenres(genres = [], page = 1) {
  if (!Array.isArray(genres) || genres.length === 0) return [];
  const genreString = genres.join(',');
  const url = buildUrl(
    '/discover/movie',
    `with_genres=${genreString}&page=${page}`
  );
  const data = await fetchTMDB(url);
  return data.results ?? [];
}

/** Search movies */
export async function searchMovies(query = '', page = 1) {
  if (!query?.trim()) return [];
  const url = buildUrl(
    '/search/movie',
    `query=${encodeURIComponent(query.trim())}&page=${page}`
  );
  const data = await fetchTMDB(url);
  return data.results ?? [];
}

/** Full movie details + credits + reviews */
export async function getMovieDetails(movieId) {
  if (!movieId) throw new Error('movieId is required');
  const url = buildUrl(
    `/movie/${movieId}`,
    'append_to_response=credits,reviews'
  );
  return fetchTMDB(url);
}

/** Genre list (for filters / dropdowns) */
export async function getGenres() {
  const url = buildUrl('/genre/movie/list');
  const data = await fetchTMDB(url);
  return data.genres ?? [];
}

// ---------------------------------------------------------------
// 4. IMAGE BASE URL
// ---------------------------------------------------------------
export const imageBaseUrl = 'https://image.tmdb.org/t/p/w500';