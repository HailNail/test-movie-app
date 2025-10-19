import { Provider } from "react-redux";
import { ThemeProvider } from "@/components/theme-provider";
import { store } from "./app/store";
import { MoviesList } from "./features/movies/MoviesList";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { SingleMoviePage } from "./features/movies/SingleMoviePage";
import Home from "./app/Home";
import Header from "./app/Header";

const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <Router>
          <div className="min-h-screen bg-background text-foreground">
            <Header />

            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/movies" element={<MoviesList />}></Route>
                <Route
                  path="/movies/:movieTitle"
                  element={<SingleMoviePage />}
                />
              </Routes>
            </main>
          </div>
        </Router>
      </ThemeProvider>
    </Provider>
  );
};

export default App;
