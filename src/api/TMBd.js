const API_KEY = "bc018f22cda468f83bd0310241a235a3";
const BASE_URL = "https://api.themoviedb.org/3";

export const searchMovie = async (query, page = 1) => {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=es-ES&query=${encodeURIComponent(query)}&page=${page}`
  );
  const data = await res.json();
  console.log(data);
  return data.results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    year: movie.release_date ? movie.release_date.split("-")[0] : "----",
    overview: movie.overview,
      poster2: movie.backdrop_path
      ? `https://image.tmdb.org/t/p/w1280/${movie.poster_path}`
      : "https://via.placeholder.com/200x300?text=No+Image",
    vote: movie.vote_average,
    poster: movie.poster_path
      ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
      : "https://via.placeholder.com/200x300?text=No+Image",
  }));
};
//populares
export const getRandomMovies = async () => {
  const queries = ["Avengers", "Batman", "Matrix", "Spider", "Toy"];
  const randomQuery = queries[Math.floor(Math.random() * queries.length)];
  return searchMovie(randomQuery);
};

export const getLatestMovies = async () => {
  const currentYear = new Date().getFullYear();
  return searchMovie(currentYear);
};

export const getRecommendedMovies = async () => {
  return searchMovie("recommendation");
};