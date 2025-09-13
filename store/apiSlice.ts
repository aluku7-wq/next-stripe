import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";

const baseUrl = "https://fakestoreapi.com";

// Create a base query function with custom headers
const baseQuery = fetchBaseQuery({
  baseUrl,
});
export const apiSlice = createApi({
  baseQuery,
  tagTypes: ["api"],

  // initialize an empty api service that we'll inject endpoints into later as needed
  endpoints: () => ({}),
});
