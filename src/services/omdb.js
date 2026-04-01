const API_KEY = '1cd66749';
const BASE_URL = 'https://www.omdbapi.com/';

export async function fetchSpiderManMovies() {
  const response = await fetch(`${BASE_URL}?s=spider%20man&apikey=${API_KEY}`);
  const data = await response.json();

  if (!response.ok || data.Response === 'False') {
    throw new Error(data.Error || 'Não foi possível carregar os filmes.');
  }

  return data.Search || [];
}

export async function fetchMovieDetails(imdbID) {
  const response = await fetch(`${BASE_URL}?i=${imdbID}&apikey=${API_KEY}`);
  const data = await response.json();

  if (!response.ok || data.Response === 'False') {
    throw new Error(data.Error || 'Não foi possível carregar os detalhes do filme.');
  }

  return data;
}
