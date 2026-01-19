import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Application {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  companyName?: string;  
  date: string;
  fileUrl?: string;  
}

export const applicationApi = createApi({
  reducerPath: "applicationApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3002" }),
  endpoints: (builder) => ({
    getPartnerApps: builder.query<Application[], void>({
      query: () => "/partnerApplications",
    }),
    getVacancyApps: builder.query<Application[], void>({
      query: () => "/vacancyApplications",
    }),
  }),
});

export const { useGetPartnerAppsQuery, useGetVacancyAppsQuery } = applicationApi;