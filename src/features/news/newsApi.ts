import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface NewsItem {
  id: string;
  title: string;
  shortDescription: string;
  content: string;
  date: string;
  status: "Показать" | "Скрыть";
  imageUrl: string;
}

export const newsApi = createApi({
  reducerPath: "newsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3002" }),
  tagTypes: ["News"],
  endpoints: (builder) => ({
getNews: builder.query<{ data: any[]; totalCount: number }, number>({
  query: (page = 1) => {
    const limit = 6;
    const start = (page - 1) * limit;
    return `/news?_start=${start}&_limit=${limit}`;
  },
  transformResponse: (response: any, meta) => {
    const data = Array.isArray(response) ? response : (response.data || []);

    let totalCount = 0;
    if (meta?.response?.headers) {
      const headerKeys = ['x-total-count', 'X-Total-Count', 'total-count'];
      for (const key of headerKeys) {
        const value = meta.response.headers.get(key);
        if (value) {
          totalCount = Number(value);
          break;
        }
      }
    }

    if (totalCount === 0) {
      totalCount = data.length === 6 ? 12 : data.length;
    }

    return {
      data,
      totalCount,
    };
  },
  providesTags: ["News"],
}),
    addNews: builder.mutation<void, Partial<NewsItem>>({
      query: (body) => ({ 
        url: "/news", 
        method: "POST", 
        body: {
          ...body,
          date: new Date().toLocaleDateString('ru-RU'),
        } 
      }),
      invalidatesTags: ["News"],
    }),

    updateNews: builder.mutation<void, Partial<NewsItem>>({
      query: ({ id, ...patch }) => ({ 
        url: `/news/${id}`, 
        method: "PATCH", 
        body: patch 
      }),
      invalidatesTags: ["News"],
    }),
getNewsById: builder.query<any, string>({
  query: (id) => `/news/${id}`,
  providesTags: (result, error, id) => [{ type: 'News', id }],
}),

    deleteNews: builder.mutation<void, string>({
      query: (id) => ({ 
        url: `/news/${id}`, 
        method: "DELETE" 
      }),
      invalidatesTags: ["News"],
    }),
  }),
});

export const { 
  useGetNewsQuery, 
  useAddNewsMutation, 
  useUpdateNewsMutation, 
  useDeleteNewsMutation,
  useGetNewsByIdQuery,
} = newsApi;