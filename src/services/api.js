import axios from 'axios';

// Update this base URL to match your Django backend
const BASE_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: BASE_URL,
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (email, password) => 
    api.post('/auth/login/', { email, password }),
  
  register: (userData) => 
    api.post('/auth/register/', userData),
   // ✅ NEW LOGOUT API
  logout: () => 
    api.post('/auth/logout/'),
};


export const studentAPI = {
  getAll: () => 
    api.get('/students/'),

  getById: (id) => 
    api.get(`/students/${id}/`),  // ✅ NEW API
  
  getById: (id) => 
    api.get(`/students/${id}/`),
  
  create: (studentData) => 
    api.post('/students/', studentData),
  
  update: (id, studentData) => 
    api.put(`/students/edit/${id}/`, studentData),
  
  delete: (id) => 
    api.delete(`/students/delete/${id}/`),
};

export default api;