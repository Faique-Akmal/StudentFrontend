// src/App.js
import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { useThemeStore } from './store/useThemeStore';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import './App.css';

function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
  const initialize = useAuthStore((state) => state.initialize);
  const theme = useThemeStore((state) => state.theme); // ✅ Get current theme

  useEffect(() => {
    initialize();
  }, [initialize]);

  // ✅ Apply theme to body
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className={`App ${theme}-mode`}>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/students" 
            element={
              <ProtectedRoute>
                <StudentList />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/students/add" 
            element={
              <ProtectedRoute>
                <StudentForm />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/students/edit/:id" 
            element={
              <ProtectedRoute>
                <StudentForm />
              </ProtectedRoute>
            } 
          />
          <Route path="/" element={<Navigate to="/students" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;