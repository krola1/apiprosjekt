import { tmdb } from "./tmdb";

/// uses axios instance to fetch data from /movie/popular endpoint
export const fetchPoularMovies = async () => {
  const res = await tmdb.get("/movie/popular");
  return res.data;
};

//fetches info about a spesific movie based on id
export const fetchMovieDetails = async (id) => {
  const res = await tmdb.get(`/movie/${id}`);
  return res.data;
};

/// fetches data based on searchquery
export const fetchSearchMovies = async (query) => {
  const res = await tmdb.get("/search/movie", {
    params: {
      query,
      include_adult: false,
    },
  });
  return res.data;
};
