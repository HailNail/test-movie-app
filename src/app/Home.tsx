import { CarouselComponent } from "@/components/carousel-component";
import MoviesCards from "@/features/movies/MoviesCards";
import { Button } from "@/components/ui/button";

import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center gap-8">
      <CarouselComponent />
      <MoviesCards />
      <Button className="w-[70%]" onClick={() => navigate("/movies")}>
        Go to all movies
      </Button>
    </div>
  );
};

export default Home;
