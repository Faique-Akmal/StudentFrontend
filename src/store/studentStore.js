import { create } from 'zustand';
import { studentAPI } from '../services/api';

export const useStudentStore = create((set, get) => ({
  // State
  students: [],
  currentStudent: null,
  loading: false,
  error: null,
  operationLoading: false,
  operationError: null,

  // Actions
  fetchStudents: async () => {
    set({ loading: true, error: null });
    
    try {
      const response = await studentAPI.getAll();
      set({ 
        students: response.data,
        loading: false,
        error: null
      });
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to fetch students';
      set({ 
        loading: false, 
        error: errorMessage 
      });
    }
  },

  fetchStudentById: async (id) => {
    set({ operationLoading: true, operationError: null });
    
    try {
      const response = await studentAPI.getById(id);
      set({ 
        currentStudent: response.data,
        operationLoading: false,
        operationError: null
      });
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to fetch student';
      set({ 
        operationLoading: false, 
        operationError: errorMessage 
      });
    }
  },

  createStudent: async (studentData) => {
    set({ operationLoading: true, operationError: null });
    
    try {
      const response = await studentAPI.create(studentData);
      // Your API returns: {"message": "Student added successfully!", "student_id": 1}
      const newStudent = { 
        id: response.data.student_id, 
        ...studentData 
      };
      
      set(state => ({
        students: [...state.students, newStudent],
        operationLoading: false,
        operationError: null
      }));
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to create student';
      set({ 
        operationLoading: false, 
        operationError: errorMessage 
      });
      return { success: false, error: errorMessage };
    }
  },

  updateStudent: async (id, studentData) => {
    set({ operationLoading: true, operationError: null });
    
    try {
      await studentAPI.update(id, studentData);
      
      set(state => ({
        students: state.students.map(student =>
          student.id === parseInt(id) ? { ...student, ...studentData } : student
        ),
        operationLoading: false,
        operationError: null
      }));
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to update student';
      set({ 
        operationLoading: false, 
        operationError: errorMessage 
      });
      return { success: false, error: errorMessage };
    }
  },

  deleteStudent: async (id) => {
    set({ operationLoading: true, operationError: null });
    
    try {
      await studentAPI.delete(id);
      
      set(state => ({
        students: state.students.filter(student => student.id !== parseInt(id)),
        operationLoading: false,
        operationError: null
      }));
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to delete student';
      set({ 
        operationLoading: false, 
        operationError: errorMessage 
      });
      return { success: false, error: errorMessage };
    }
  },

  clearCurrentStudent: () => set({ currentStudent: null }),
  clearError: () => set({ error: null, operationError: null })
}));