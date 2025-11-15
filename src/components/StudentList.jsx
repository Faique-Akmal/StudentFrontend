import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useStudentStore } from '../store/studentStore';
import { useAuthStore } from '../store/authStore';

function StudentList() {
  const { 
    students, 
    loading, 
    error, 
    operationLoading,
    fetchStudents, 
    deleteStudent 
  } = useStudentStore();

//   const isAuthenticated = useAuthStore.getState().isAuthenticated
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  console.log(isAuthenticated);
  

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      await deleteStudent(id);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="student-list-container">
      <div className="student-list-header">
        {/* <h1>{isAuthenticated}</h1> */}
        <h2>Student List</h2>
        <Link to="/students/add" className="btn btn-primary">
          Add New Student
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {students.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <p>No students found. <Link to="/students/add">Add the first student</Link></p>
        </div>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>City</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.city}</td>
                <td className="actions">
                  <Link 
                    to={`/students/edit/${student.id}`} 
                    className="btn btn-warning"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(student.id)}
                    className="btn btn-danger"
                    disabled={operationLoading}
                  >
                    {operationLoading ? 'Deleting...' : 'Delete'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;