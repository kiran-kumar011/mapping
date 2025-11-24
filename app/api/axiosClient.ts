import { Platform } from 'react-native';
import axios, {
  AxiosInstance,
  AxiosResponse,
  AxiosError,
  InternalAxiosRequestConfig,
} from 'axios';
import { getSecureValue } from '../utils/Keychain';

export const getBaseURL = () => {
  // Android emulator maps host machine's localhost to 10.0.2.2
  if (__DEV__) {
    return Platform.OS === 'ios'
      ? 'http://localhost:3000' // iOS Simulator
      : 'http://10.0.2.2:3000'; // Android Emulator (AVD)
  }
  return 'https://api.example.com';
};

// You can define your token logic here
const token = await getSecureValue('token'); // or AsyncStorage if React Native

// Optional: Define request/response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}

export interface ApiError {
  message: string;
  statusCode?: number;
  details?: any;
}

// Create the axios instance
const axiosClient: AxiosInstance = axios.create({
  baseURL: getBaseURL(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

// Response Interceptor
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<ApiError>) => {
    // Global error handling
    if (error.response?.status === 401) {
      // Redirect to login or logout
      console.warn('Unauthorized - Redirecting to login');
    }
    return Promise.reject(error);
  },
);

export default axiosClient;
