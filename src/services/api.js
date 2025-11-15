import axios from 'axios';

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
  
  logout: () => 
    api.post('/auth/logout/'),
};

export const studentAPI = {
  getAll: () => 
    api.get('/students/'),
  
  getById: (id) => 
    api.get(`/students/${id}/`),
  
  create: (studentData) => {
    // ✅ FORMDATA USE KARO PHOTO KE LIYE
    const formData = new FormData();
    formData.append('name', studentData.name);
    formData.append('age', studentData.age);
    formData.append('city', studentData.city);
    if (studentData.photo) {
      formData.append('photo', studentData.photo);
    }
    
    return api.post('/students/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  
  update: (id, studentData) => {
    // ✅ FORMDATA USE KARO PHOTO KE LIYE
    const formData = new FormData();
    formData.append('name', studentData.name);
    formData.append('age', studentData.age);
    formData.append('city', studentData.city);
    if (studentData.photo) {
      formData.append('photo', studentData.photo);
    }
    
    return api.put(`/students/${id}/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  
  delete: (id) => 
    api.delete(`/students/delete/${id}/`),
};

export default api;