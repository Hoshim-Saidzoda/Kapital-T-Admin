import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import { authApi } from "../features/auth/authApi";
import { newsApi } from "../features/news/newsApi";
import { vacancyApi } from "../features/vacancy/vacancyApi";
import { applicationApi } from "../features/applications/applications.Api"; 
export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [newsApi.reducerPath]: newsApi.reducer,
    [vacancyApi.reducerPath]: vacancyApi.reducer,
    [applicationApi.reducerPath]: applicationApi.reducer, 
  },
  middleware: (getDefault) =>
    getDefault().concat(
      authApi.middleware, 
      newsApi.middleware, 
      vacancyApi.middleware,
      applicationApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;