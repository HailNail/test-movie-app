import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { createAppAsyncThunk } from "@/app/withTypes";

export interface Movie {
  title: string;
  year: string;
  rated: string;
  released: string;
  runtime: string;
  genre: string;
  director: string;
  writer: string;
  actors: string;
  plot: string;
  language: string;
  country: string;
  Awards: string;
  Poster: string;
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Images: string[];
}

export interface MoviesState {
  isLoading: boolean;
  data: Movie[];
  error: boolean;
}

export const fetchMovies = createAppAsyncThunk(
  "movies/fetchMovies",
  async () => {
    const response = await fetch("https://www.apirequest.in/movie/api");
    const data = await response.json();

    // Convert the entire data object to string and replace http with https
    const jsonString = JSON.stringify(data);
    const secureJsonString = jsonString.replace(/http:\/\//g, "https://");

    return JSON.parse(secureJsonString);
  }
);

export const fetchMovieByTitle = createAppAsyncThunk(
  "movies/fetchMovieByTitle",
  async (movieTitle: string) => {
    const response = await fetch(
      `https://www.apirequest.in/movie/api/title/${encodeURIComponent(
        movieTitle
      )}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch movie");
    }

    const data = await response.json();
    const movieData = Array.isArray(data) ? data[0] : data;
    const jsonString = JSON.stringify(movieData);
    const secureJsonString = jsonString.replace(/http:\/\//g, "https://");

    return JSON.parse(secureJsonString);
  }
);

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    isLoading: false,
    data: [] as Movie[],
    error: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.error = true;
      })
      .addCase(fetchMovieByTitle.pending, (state) => {
        state.isLoading = true;
        state.error = false;
      })
      .addCase(fetchMovieByTitle.fulfilled, (state, action) => {
        state.isLoading = false;
        // If the API returns a single movie, add it to data array
        if (
          action.payload &&
          !state.data.find((m) => m.title === action.payload.title)
        ) {
          state.data.push(action.payload);
        }
      })
      .addCase(fetchMovieByTitle.rejected, (state) => {
        state.isLoading = false;
        state.error = true;
      });
  },
  selectors: {
    selectAllMovies: (moviesState) => moviesState.data,
    selectMovieByTitle: (moviesState, movieTitle: string) => {
      return moviesState.data.find(
        (movie: Movie) =>
          movie.title.toLowerCase().trim() === movieTitle.toLowerCase().trim()
      );
    },
    selectMoviesLoading: (moviesState) => moviesState.isLoading,
    selectMoviesError: (moviesState) => moviesState.error,
  },
});

export const {
  selectAllMovies,
  selectMovieByTitle,
  selectMoviesLoading,
  selectMoviesError,
} = moviesSlice.selectors;

export default moviesSlice.reducer;
