import {
  // useMovieDetails,
  usePopularMovies,
  useSearchMovies,
} from "./hooks/tmdbQueries";
import "./App.css";
import { fetchSearchMovies } from "./api/tmdbAxios";

function App() {
  const { data, isLoading, isError, error } = usePopularMovies();
  const movieList = data?.results;
  // console.log(movieList);

  const { data: searchMovies } = useSearchMovies("superman");
  console.log(searchMovies);

  if (isError) return <h1>An error occured : {error}</h1>;
  if (isLoading) return <h1>Movies are loading.....</h1>;

  return (
    <>
      {movieList.map((movie) => (
        <h3 key={movie.id}>{movie.title}</h3>
      ))}
    </>
  );
}

export default App;
