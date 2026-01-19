import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type User = {
  id: number;
  email: string;
  password: string;
  role: string;
  fullName: string;
  phone: string;
};

type LoginRequest = {
  phone: string;
  password: string;
};

 export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3002",  
  }),
  endpoints: (builder) => ({
    login: builder.query<User[], LoginRequest>({
      query: ({ phone, password }) =>
        `/users?phone=${phone}&password=${password}`,
    }),
  }),
});

 export const { useLazyLoginQuery } = authApi;
