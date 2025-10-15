import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchMovies } from "./moviesSlice";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router-dom";
import { selectAllMovies } from "./moviesSlice";
import { useEffect } from "react";

export const MoviesList = () => {
  const dispatch = useAppDispatch();
  const movies = useAppSelector(selectAllMovies);
  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);
  console.log(movies);

  const renderedMovies = movies.data.map((movie) => (
    <Card key={movie.imdbID}>
      <CardHeader>
        <CardTitle>
          <Link to={`/movies/${movie.imdbID}`}>{movie.title}</Link>
        </CardTitle>
        <CardDescription>{movie.plot}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul>
          <li>{movie.genre}</li>
          <li>{movie.year}</li>
          <li>{movie.runtime}</li>
          <li>{movie.director}</li>
          <li>{movie.imdbRating}</li>
        </ul>
      </CardContent>
    </Card>
  ));

  return (
    <section>
      <h2>Movies</h2>
      {movies.isLoading ? <h1>Loading</h1> : renderedMovies}
    </section>
  );
};
