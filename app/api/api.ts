// utils/api.ts
import axiosClient, { ApiResponse } from './axiosClient';

type Config = Record<string, any>;

const api = {
  get: async <T>(url: string, config?: Config): Promise<T> => {
    const response = await axiosClient.get<ApiResponse<T>>(url, config);
    return response.data.data;
  },

  post: async <T, B = unknown>(
    url: string,
    body: B,
    config?: Config,
  ): Promise<T> => {
    const response = await axiosClient.post<ApiResponse<T>>(url, body, config);
    return response.data.data;
  },

  put: async <T, B = unknown>(
    url: string,
    body: B,
    config?: Config,
  ): Promise<T> => {
    const response = await axiosClient.put<ApiResponse<T>>(url, body, config);
    return response.data.data;
  },

  patch: async <T, B = unknown>(
    url: string,
    body: B,
    config?: Config,
  ): Promise<T> => {
    const response = await axiosClient.patch<ApiResponse<T>>(url, body, config);
    return response.data.data;
  },

  delete: async <T>(url: string, config?: Config): Promise<T> => {
    const response = await axiosClient.delete<ApiResponse<T>>(url, config);
    return response.data.data;
  },
};

export default api;
