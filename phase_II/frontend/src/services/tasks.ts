import axios from 'axios';
import { Task, TaskCreate, TaskUpdate } from '../../../shared/types/Task';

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

export const taskService = {
  async getAllTasks() {
    try {
      const response = await api.get('/tasks/');
      return response.data;
    } catch (error: any) {
      // Check if it's a network error
      if (error.isAxiosError && (error.code === 'ERR_NETWORK' || error.message === 'Network Error')) {
        throw { message: 'Unable to connect to the server. Please check your internet connection and try again.' };
      }

      // Handle axios error response data
      if (error?.response?.data) {
        throw error.response.data;
      }

      // For other errors, use the original message or a generic one
      throw { message: error.message || 'An error occurred' };
    }
  },

  async createTask(taskData: TaskCreate) {
    try {
      const response = await api.post('/tasks/', taskData);
      return response.data;
    } catch (error: any) {
      // Check if it's a network error
      if (error.isAxiosError && (error.code === 'ERR_NETWORK' || error.message === 'Network Error')) {
        throw { message: 'Unable to connect to the server. Please check your internet connection and try again.' };
      }

      // Handle axios error response data
      if (error?.response?.data) {
        throw error.response.data;
      }

      // For other errors, use the original message or a generic one
      throw { message: error.message || 'An error occurred' };
    }
  },

  async getTaskById(id: number) {
    try {
      const response = await api.get(`/tasks/${id}`);
      return response.data;
    } catch (error: any) {
      // Check if it's a network error
      if (error.isAxiosError && (error.code === 'ERR_NETWORK' || error.message === 'Network Error')) {
        throw { message: 'Unable to connect to the server. Please check your internet connection and try again.' };
      }

      // Handle axios error response data
      if (error?.response?.data) {
        throw error.response.data;
      }

      // For other errors, use the original message or a generic one
      throw { message: error.message || 'An error occurred' };
    }
  },

  async updateTask(id: number, taskData: TaskUpdate) {
    try {
      const response = await api.put(`/tasks/${id}`, taskData);
      return response.data;
    } catch (error: any) {
      // Check if it's a network error
      if (error.isAxiosError && (error.code === 'ERR_NETWORK' || error.message === 'Network Error')) {
        throw { message: 'Unable to connect to the server. Please check your internet connection and try again.' };
      }

      // Handle axios error response data
      if (error?.response?.data) {
        throw error.response.data;
      }

      // For other errors, use the original message or a generic one
      throw { message: error.message || 'An error occurred' };
    }
  },

  async toggleTaskCompletion(id: number) {
    try {
      const response = await api.patch(`/tasks/${id}/toggle`);
      return response.data;
    } catch (error: any) {
      // Check if it's a network error
      if (error.isAxiosError && (error.code === 'ERR_NETWORK' || error.message === 'Network Error')) {
        throw { message: 'Unable to connect to the server. Please check your internet connection and try again.' };
      }

      // Handle axios error response data
      if (error?.response?.data) {
        throw error.response.data;
      }

      // For other errors, use the original message or a generic one
      throw { message: error.message || 'An error occurred' };
    }
  },

  async deleteTask(id: number) {
    try {
      const response = await api.delete(`/tasks/${id}`);
      return response.data;
    } catch (error: any) {
      // Check if it's a network error
      if (error.isAxiosError && (error.code === 'ERR_NETWORK' || error.message === 'Network Error')) {
        throw { message: 'Unable to connect to the server. Please check your internet connection and try again.' };
      }

      // Handle axios error response data
      if (error?.response?.data) {
        throw error.response.data;
      }

      // For other errors, use the original message or a generic one
      throw { message: error.message || 'An error occurred' };
    }
  }
};