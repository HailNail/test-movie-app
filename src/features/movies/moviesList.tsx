import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchMovies, selectMoviesLoading } from "./moviesSlice";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { selectAllMovies } from "./moviesSlice";
import { useEffect, useState } from "react";
import { Navbar } from "@/app/Navbar";
import { Spinner } from "@/components/ui/spinner";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export const MoviesList = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [query, setQuery] = useState("");
  const movies = useAppSelector(selectAllMovies);
  const loading = useAppSelector(selectMoviesLoading);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const filteredMovies = (movies || []).filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleSearch = (query: string) => {
    setQuery(query);
  };

  const renderedMovies = filteredMovies.map((movie) => (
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
              <p>{movie.plot.substring(0, 80)}...</p>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul>
              <li>Genre: {movie.genre}</li>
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
                  {movie.imdbRating === "N/A" ? "Not rated" : movie.imdbRating}
                </Badge>
              </li>
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </Link>
  ));

  return (
    <section>
      <Navbar
        query={query}
        setQuery={setQuery}
        handleSearch={handleSearch}
        length={filteredMovies.length}
      />
      <h1 className="text-4xl text-center font-bold my-8">Movies</h1>
      {loading ? (
        <div className="w-full flex justify-center p-4">
          <Spinner className="size-6" />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-4 gap-4">{renderedMovies}</div>
        </div>
      )}
      <Button onClick={() => navigate("/")} className="w-full my-4">
        Back to Home
      </Button>
    </section>
  );
};
