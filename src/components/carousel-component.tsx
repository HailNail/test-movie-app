import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { motion, scale } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  fetchMovies,
  selectAllMovies,
  selectMoviesLoading,
} from "@/features/movies/moviesSlice";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Spinner } from "./ui/spinner";

export function CarouselComponent() {
  const dispatch = useAppDispatch();
  const movies = useAppSelector(selectAllMovies);
  const isLoading = useAppSelector(selectMoviesLoading);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const sortedMovies = Array.from(movies || [])
    .sort((a, b) => parseFloat(b.imdbRating) - parseFloat(a.imdbRating))
    .slice(0, 6);

  if (isLoading) {
    return (
      <div className="w-full flex justify-center p-4">
        <Spinner className="size-6" />
      </div>
    );
  }

  return (
    <>
      <h1 className="text-3xl text-center p-4 text-rose-500 font-bold">
        Bestsellers
      </h1>
      <Carousel className="w-[70%]">
        <CarouselContent className="-ml-1">
          {sortedMovies.map((movie) => (
            <CarouselItem
              className="pl-1 md:basis-1/2 lg:basis-1/3"
              key={movie.imdbID}
            >
              <Link to={`/movies/${movie.title}`}>
                <motion.div
                  className="p-1"
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ y: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card>
                    <CardHeader className="flex aspect-square items-center justify-center ">
                      <img
                        className="aspect-4/6 w-full object-cover rounded-2xl"
                        src={movie.Poster}
                        alt={movie.title}
                        onError={(
                          e: React.SyntheticEvent<HTMLImageElement, Event>
                        ) => {
                          e.currentTarget.src = movie.Images[0] ?? "";
                        }}
                      />
                    </CardHeader>
                  </Card>
                </motion.div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </>
  );
}
