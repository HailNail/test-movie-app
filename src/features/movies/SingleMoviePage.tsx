import { useParams } from "react-router-dom";

import { useAppSelector } from "@/app/hooks";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { selectMovieById } from "./moviesSlice";

export const SingleMoviePage = () => {
  const { movieId } = useParams();

  const movie = useAppSelector((state) => selectMovieById(state, movieId!));

  if (!movie) {
    return (
      <section>
        <h2>Movie not found!</h2>
      </section>
    );
  }

  return (
    <section>
      <Card>
        <CardHeader>
          <CardTitle>{movie.title}</CardTitle>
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
    </section>
  );
};
