import axios from 'axios';
import { UserLogin, UserRegistration } from '../../../shared/types/User';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  async register(userData: UserRegistration) {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error: any) {
      // Return the response data object or message to preserve error details
      const errorResponse = error.response?.data;
      if (errorResponse) {
        throw errorResponse;
      } else {
        throw { message: error.message || 'An error occurred' };
      }
    }
  },

  async login(credentials: UserLogin) {
    try {
      const response = await api.post('/auth/token', {
        username: credentials.email,
        password: credentials.password,
      });

      if (response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token);
      }

      return response.data;
    } catch (error: any) {
      // Return the response data object or message to preserve error details
      const errorResponse = error.response?.data;
      if (errorResponse) {
        throw errorResponse;
      } else {
        throw { message: error.message || 'An error occurred' };
      }
    }
  },

  async logout() {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
  },

  async getCurrentUser() {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error: any) {
      // Return the response data object or message to preserve error details
      const errorResponse = error.response?.data;
      if (errorResponse) {
        throw errorResponse;
      } else {
        throw { message: error.message || 'An error occurred' };
      }
    }
  },

  isAuthenticated() {
    return !!localStorage.getItem('access_token');
  },

  getToken() {
    return localStorage.getItem('access_token');
  }
};