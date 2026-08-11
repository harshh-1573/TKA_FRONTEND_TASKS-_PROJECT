import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = () => {
    setLoading(true);
    axios.get('http://localhost:3001/employees')
      .then(response => {
        setEmployees(response.data);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load employee records.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete employee "${name}"?`)) {
      axios.delete(`http://localhost:3001/employees/${id}`)
        .then(() => {
          setEmployees(prevEmps => prevEmps.filter(emp => emp.id !== id));
          alert(`Employee "${name}" deleted.`);
        })
        .catch(err => {
          console.error(err);
          alert('Failed to delete employee.');
        });
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;
  }

  if (error) {
    return <div className="error-message" style={{ marginTop: '50px' }}>{error}</div>;
  }

  return (
    <div className="employees-page">
      <h2>Manage Employees (Admin Panel)</h2>
      {employees.length === 0 ? (
        <p>No employees recorded.</p>
      ) : (
        <div className="table-responsive">
          <table className="emp-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Photo</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Position</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>
                    <img 
                      src={emp.photo || 'https://via.placeholder.com/40'} 
                      alt={emp.name} 
                      className="table-avatar"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/40';
                      }}
                    />
                  </td>
                  <td><strong>{emp.name}</strong></td>
                  <td>{emp.email}</td>
                  <td>
                    <span className="role-badge">{emp.role}</span>
                  </td>
                  <td>{emp.position}</td>
                  <td>${emp.salary}</td>
                  <td>
                    <div className="action-buttons">
                      <NavLink to={`/employee/${emp.id}`} className="btn-sm view">
                        View
                      </NavLink>
                      <NavLink to={`/employee/edit/${emp.id}`} className="btn-sm edit">
                        Edit
                      </NavLink>
                      <button onClick={() => handleDelete(emp.id, emp.name)} className="btn-sm delete">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Employees;
