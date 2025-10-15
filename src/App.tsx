import { Provider } from "react-redux";
import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "@/components/mode-toogle";
import { store } from "./app/store";
import { MoviesList } from "./features/movies/moviesList";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { SingleMoviePage } from "./features/movies/SingleMoviePage";
import { Navbar } from "./app/Navbar";

const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <Router>
          <div className="min-h-screen bg-background text-foreground">
            <header className="border-b">
              <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold">My App</h1>
                <ModeToggle />
              </div>
            </header>
            <Navbar />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<MoviesList />}></Route>
                <Route path="/movies/:movieId" element={<SingleMoviePage />} />
              </Routes>
            </main>
          </div>
        </Router>
      </ThemeProvider>
    </Provider>
  );
};

export default App;
