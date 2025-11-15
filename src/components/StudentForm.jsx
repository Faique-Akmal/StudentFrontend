import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStudentStore } from '../store/studentStore';

function StudentForm() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    city: '',
    photo: null
  });
  const [photoPreview, setPhotoPreview] = useState('');
  
  const { 
    currentStudent,
    operationLoading,
    operationError,
    fetchStudentById,
    createStudent,
    updateStudent,
    clearCurrentStudent,
    clearError
  } = useStudentStore();
  
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit && id) {
      fetchStudentById(id);
    }

    return () => {
      clearCurrentStudent();
      clearError();
    };
  }, [isEdit, id, fetchStudentById, clearCurrentStudent, clearError]);

  useEffect(() => {
    if (isEdit && currentStudent) {
      setFormData({
        name: currentStudent.name || '',
        age: currentStudent.age || '',
        city: currentStudent.city || '',
        photo: null
      });
      setPhotoPreview(currentStudent.photo || '');
    }
  }, [isEdit, currentStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        photo: file
      }));
      
      // Preview create karo
      const reader = new FileReader();
      reader.onload = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setFormData(prev => ({
      ...prev,
      photo: null
    }));
    setPhotoPreview('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.age || !formData.city.trim()) {
      alert('Please fill all required fields');
      return;
    }

    const studentData = {
      name: formData.name.trim(),
      age: parseInt(formData.age),
      city: formData.city.trim(),
      photo: formData.photo
    };

    let result;
    if (isEdit) {
      result = await updateStudent(id, studentData);
    } else {
      result = await createStudent(studentData);
    }

    if (result && result.success) {
      navigate('/students');
    }
  };

  return (
    <div className="form-container">
      <h2>{isEdit ? 'Edit Student' : 'Add New Student'}</h2>
      {operationError && <div className="alert alert-error">{operationError}</div>}
      
      <form onSubmit={handleSubmit}>
        {/* ✅ PHOTO UPLOAD SECTION */}
        <div className="form-group">
          <label>Student Photo:</label>
          <div className="photo-upload-section">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="photo-input"
            />
            
            {(photoPreview || (isEdit && currentStudent?.photo)) && (
              <div className="photo-preview">
                <img 
                  src={photoPreview || currentStudent?.photo} 
                  alt="Student preview" 
                  className="preview-image"
                />
                <button 
                  type="button" 
                  onClick={removePhoto}
                  className="btn btn-danger btn-sm"
                >
                  Remove Photo
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter student name"
          />
        </div>
        
        <div className="form-group">
          <label>Age:</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            min="1"
            max="100"
            placeholder="Enter student age"
          />
        </div>
        
        <div className="form-group">
          <label>City:</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            placeholder="Enter student city"
          />
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={operationLoading}
          >
            {operationLoading ? 'Saving...' : (isEdit ? 'Update Student' : 'Add Student')}
          </button>
          
          <button 
            type="button" 
            className="btn btn-danger"
            onClick={() => navigate('/students')}
            disabled={operationLoading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;