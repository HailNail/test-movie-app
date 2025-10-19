import { useAppDispatch, useAppSelector } from "@/app/hooks";
import React, { useEffect } from "react";
import {
  fetchMovies,
  selectAllMovies,
  selectMoviesLoading,
} from "./moviesSlice";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";

type Genre = "Adventure" | "Drama" | "Crime";

const MoviesCards = () => {
  const dispatch = useAppDispatch();
  const movies = useAppSelector(selectAllMovies);
  const loading = useAppSelector(selectMoviesLoading);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const genres: Genre[] = ["Adventure", "Drama", "Crime"];

  if (loading) {
    return (
      <div className="w-full flex justify-center">
        <Spinner className="size-6" />
      </div>
    );
  }

  const renderMoviesByGenre = (genre: Genre) => {
    const filteredMovies = movies
      .filter((movie) => movie.genre.includes(genre))
      .slice(0, 3);

    return filteredMovies.map((movie) => (
      <Link to={`/movies/${movie.title}`} key={movie.imdbID}>
        <motion.div
          whileHover={{ scale: 0.99 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Card>
            <CardHeader>
              <img
                className="aspect-4/6 w-full object-cover rounded-t-xl"
                src={movie.Poster}
                alt={movie.title}
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                  e.currentTarget.src = movie.Images[0] ?? ""; // typed access to .src
                }}
              />
              <CardTitle className="text-rose-500 font-bold mt-4">
                {movie.title}
              </CardTitle>
              <CardDescription>
                <p>{movie.plot.substring(0, 70)}...</p>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul>
                <li>
                  Year: {movie.released === "N/A" ? movie.year : movie.released}
                </li>
                <li>
                  Runtime: {movie.runtime === "N/A" ? "Unknown" : movie.runtime}
                </li>
                <li>
                  Director:{" "}
                  {movie.director === "N/A"
                    ? movie.writer.substring(0, 30)
                    : movie.director}
                </li>
                <li>
                  IMDB Rating:{" "}
                  <Badge variant="destructive">
                    {" "}
                    {movie.imdbRating === "N/A"
                      ? "Not rated"
                      : movie.imdbRating}
                  </Badge>
                </li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </Link>
    ));
  };
  return (
    <div className="space-y-12 w-[70%]">
      {genres.map((genre) => (
        <section key={genre}>
          <h2 className="text-2xl font-bold mb-6 text-rose-500 text-center">
            {genre} Movies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {renderMoviesByGenre(genre)}
          </div>
        </section>
      ))}
    </div>
  );
};

export default MoviesCards;
