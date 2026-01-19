import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface VacancyItem {
  id: string;
  title: string;
  location: string;    
  experience: string;
  description: string;
  status: "Показать" | "Скрыть";
  date: string;
}
export const vacancyApi = createApi({
  reducerPath: "vacancyApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3002" }),
  tagTypes: ["Vacancies"],
  endpoints: (builder) => ({
  getVacancies: builder.query<{ data: VacancyItem[]; totalCount: number }, void>({
  query: () => `/vacancies`,  
  transformResponse: (response: VacancyItem[]) => ({
    data: response,
    totalCount: response.length,
  }),
  providesTags: ["Vacancies"],
}),
    addVacancy: builder.mutation<void, Partial<VacancyItem>>({
      query: (body) => ({ url: "/vacancies", method: "POST", body }),
      invalidatesTags: ["Vacancies"],
    }),
    updateVacancy: builder.mutation<void, Partial<VacancyItem>>({
      query: ({ id, ...patch }) => ({ url: `/vacancies/${id}`, method: "PATCH", body: patch }),
      invalidatesTags: ["Vacancies"],
    }),
    deleteVacancy: builder.mutation<void, string>({
      query: (id) => ({ url: `/vacancies/${id}`, method: "DELETE" }),
      invalidatesTags: ["Vacancies"],
    }),
    getVacancyById: builder.query<VacancyItem, string>({
  query: (id) => `/vacancies/${id}`,
  providesTags: (result, error, id) => [{ type: "Vacancies", id }],
}),
  }),
});

export const { 
  useGetVacanciesQuery, 
  useAddVacancyMutation, 
  useUpdateVacancyMutation, 
  useDeleteVacancyMutation,
  useGetVacancyByIdQuery
} = vacancyApi;