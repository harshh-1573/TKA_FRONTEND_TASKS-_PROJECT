import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import axios from 'axios';

const ViewEmp = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useOutletContext();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:3001/employees/${id}`)
      .then(response => {
        setEmployee(response.data);
      })
      .catch(err => {
        console.error(err);
        setError('Employee record not found.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleBack = () => {
    if (user && user.role === 'admin') {
      navigate('/employees');
    } else {
      navigate('/dashboard');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <div className="error-message">{error}</div>
        <button onClick={handleBack} className="btn-back" style={{ marginTop: '20px' }}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="profile-card">
      <img 
        src={employee.photo || 'https://via.placeholder.com/150'} 
        alt={employee.name} 
        className="profile-avatar"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://via.placeholder.com/150';
        }}
      />
      <h2>{employee.name}</h2>
      <p>{employee.position}</p>

      <div className="profile-details">
        <div className="detail-item">
          <span className="detail-label">ID: </span>
          <span className="detail-value">{employee.id}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Username: </span>
          <span className="detail-value">{employee.username}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Email: </span>
          <span className="detail-value">{employee.email}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Phone: </span>
          <span className="detail-value">{employee.phone}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">City: </span>
          <span className="detail-value">{employee.city}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Role: </span>
          <span className="detail-value">{employee.role}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Salary: </span>
          <span className="detail-value">${employee.salary}</span>
        </div>
      </div>

      <button onClick={handleBack} className="btn-back">
        Back
      </button>
    </div>
  );
};

export default ViewEmp;
