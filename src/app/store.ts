import {
  configureStore,
  type Action,
  type ThunkAction,
} from "@reduxjs/toolkit";
import moviesReducer from "@/features/movies/moviesSlice";
export const store = configureStore({
  reducer: {
    movies: moviesReducer,
  },
});

export type AppStore = typeof store;

export type AppDispatch = typeof store.dispatch;

export type RootState = ReturnType<typeof store.getState>;

export type AppThunk = ThunkAction<void, RootState, unknown, Action>;
