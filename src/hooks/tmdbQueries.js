import { useQuery } from "@tanstack/react-query";
import {
  fetchMovieDetails,
  fetchPoularMovies,
  fetchSearchMovies,
} from "../api/tmdbAxios";

//popular movies
export const usePopularMovies = () => {
  return useQuery({
    queryKey: ["popular"],
    queryFn: fetchPoularMovies,
  });
};

// movie details
export const useMovieDetails = (id) => {
  return useQuery({
    queryKey: ["details", id],
    queryFn: () => fetchMovieDetails(id),
    enabled: !!id,
  });
};

///search movies
export const useSearchMovies = (query) => {
  return useQuery({
    queryKey: ["movieSearch", query],
    queryFn: () => fetchSearchMovies(query),
    enabled: query?.length >= 2,
  });
};
