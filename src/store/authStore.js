import { create } from 'zustand';
import { authAPI } from '../services/api';

export const useAuthStore = create((set, get) => ({
  // State
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
  isAuthenticated: !!localStorage.getItem('token'),

  // Actions
  login: async (email, password) => {
    set({ loading: true, error: null });
    
    try {
      const response = await authAPI.login(email, password);
      const { token } = response.data;
      
      localStorage.setItem('token', token);
      
      set({ 
        token,
        isAuthenticated: true,
        loading: false,
        error: null
      });
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Login failed';
      set({ 
        loading: false, 
        error: errorMessage 
      });
      return { success: false, error: errorMessage };
    }
  },

  register: async (userData) => {
    set({ loading: true, error: null });
    
    try {
      const response = await authAPI.register(userData);
      const { message, token } = response.data;
      
      // Register successful, but DON'T set token or isAuthenticated
      // User needs to login separately
      set({ 
        loading: false,
        error: null
      });
      
      return { 
        success: true, 
        message: message || 'Registration successful! Please login.' 
      };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Registration failed';
      set({ 
        loading: false, 
        error: errorMessage 
      });
      return { success: false, error: errorMessage };
    }
  },

  // ✅ PROPER LOGOUT FUNCTION
  logout: async () => {
    const token = get().token;
    
    if (token) {
      try {
        // Backend ko bhi inform karo token delete karne ke liye
        await authAPI.logout();
      } catch (error) {
        console.log('Logout API error, but continuing with frontend logout:', error);
        // Even if API fails, do frontend logout
      }
    }
    
    // Frontend cleanup
    localStorage.removeItem('token');
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null
    });
  },

  clearError: () => set({ error: null }),

  // Initialize auth state from token
  initialize: () => {
    const token = localStorage.getItem('token');
    if (token) {
      set({ token, isAuthenticated: true });
    }
  }
}));