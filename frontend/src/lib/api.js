import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to dispatch activity event
api.interceptors.response.use(
  (response) => {
    // Dispatch custom event for activity monitoring
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('app:api-activity'));
    }
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API functions
export const authAPI = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  
  signup: async (userData) => {
    const response = await api.post('/auth/signup', userData);
    return response.data;
  },
};

// Todo API functions
export const todoAPI = {
  getTodos: async () => {
    // Get current user from localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.id;
    if (!userId) {
      throw new Error('User not authenticated');
    }
    const response = await api.get(`/todos/user/${userId}`);
    return response.data;
  },
  
  getTodosByUser: async (userId) => {
    const response = await api.get(`/todos/user/${userId}`);
    return response.data;
  },
  
  addTodo: async (todoData) => {
    const response = await api.post('/todos/add', todoData);
    return response.data;
  },
  
  updateTodo: async (id, todoData) => {
    const response = await api.put(`/todos/${id}`, todoData);
    return response.data;
  },
  
  deleteTodo: async (id) => {
    const response = await api.delete(`/todos/${id}`);
    return response.data;
  },
};

export default api;
