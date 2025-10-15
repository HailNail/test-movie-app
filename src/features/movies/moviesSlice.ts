import type { RootState } from "@/app/store";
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
  awards: string;
  poster: string;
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
    const data = await fetch("https://www.apirequest.in/movie/api");
    return data.json();
  }
);

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    isLoading: false,
    data: [],
    error: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchMovies.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchMovies.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
    });
    builder.addCase(fetchMovies.rejected, (state, action) => {
      state.error = true;
    });
  },
  selectors: {
    selectAllMovies: (moviesState) => moviesState as MoviesState,
    selectMovieById: (moviesState, movieId: string) => {
      if (!moviesState.data) return undefined;
      return moviesState.data.find((movie: Movie) => movie.imdbID === movieId);
    },
  },
});

export const { selectAllMovies, selectMovieById } = moviesSlice.selectors;

export default moviesSlice.reducer;
