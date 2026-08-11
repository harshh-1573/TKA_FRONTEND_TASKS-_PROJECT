import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3001/employees')
      .then(response => {
        setEmployees(response.data);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to fetch employees.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;
  }

  if (error) {
    return <div className="error-message" style={{ marginTop: '50px' }}>{error}</div>;
  }

  return (
    <div>
      <h2 className="dashboard-title">Employee Directory Dashboard</h2>
      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <div className="card-grid">
          {employees.map(emp => (
            <div key={emp.id} className="employee-card">
              <img 
                src={emp.photo || 'https://via.placeholder.com/150'} 
                alt={emp.name} 
                className="card-avatar"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/150';
                }}
              />
              <h3 className="card-name">{emp.name}</h3>
              <p className="card-position">{emp.position}</p>
              <div className="card-info">
                <div><strong>Email:</strong> {emp.email}</div>
                <div><strong>City:</strong> {emp.city}</div>
              </div>
              <NavLink to={`/employee/${emp.id}`} className="btn-view">
                View Details
              </NavLink>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
