import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  fetchMovieByTitle,
  selectMoviesError,
  selectMoviesLoading,
} from "./moviesSlice";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { selectMovieByTitle } from "./moviesSlice";
import { useEffect } from "react";
import { DetailItem } from "@/components/helper";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export const SingleMoviePage = () => {
  const navigate = useNavigate();
  const { movieTitle } = useParams();
  const dispatch = useAppDispatch();

  const movie = useAppSelector((state) =>
    movieTitle ? selectMovieByTitle(state, movieTitle) : undefined
  );
  const isLoading = useAppSelector(selectMoviesLoading);

  useEffect(() => {
    if (movieTitle && !movie) {
      dispatch(fetchMovieByTitle(movieTitle));
    }
  }, [dispatch, movieTitle, movie]);

  if (isLoading && !movie) {
    return (
      <div className="w-full flex justify-center">
        <Spinner className="size-6" />
      </div>
    );
  }
  if (!movie) {
    return (
      <section>
        <h2>Movie not found!</h2>
      </section>
    );
  }
  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="text-center mt-4">
        <CardTitle className="text-3xl font-bold">{movie.title}</CardTitle>
        <CardDescription className="text-lg">{movie.plot}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <img
              src={movie.Poster}
              alt={`${movie.title} poster`}
              className="aspect-4/5 w-full rounded-lg shadow-lg"
            />

            <div className="grid grid-cols-2 gap-2">
              {movie.Images?.slice(0, 3).map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${movie.title} scene ${index + 1}`}
                  className="w-full h-24 object-cover rounded-lg"
                />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <DetailItem label="Year" value={movie.year} />
              <DetailItem label="Runtime" value={movie.runtime} />
              <DetailItem label="Rating" value={movie.rated} />
              <DetailItem
                label="IMDb"
                value={`${movie.imdbRating}/10`}
                highlight
              />
            </div>

            <DetailItem label="Genre" value={movie.genre} />
            <DetailItem label="Director" value={movie.director} />
            <DetailItem label="Writers" value={movie.writer} />
            <DetailItem label="Cast" value={movie.actors} />
            <DetailItem label="Release Date" value={movie.released} />
            <Button
              className="w-full"
              variant="secondary"
              onClick={() => navigate("/movies")}
            >
              Go back to movies
            </Button>
            <Button
              className="w-full"
              variant="secondary"
              onClick={() => navigate("/")}
            >
              Go back to Home
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
