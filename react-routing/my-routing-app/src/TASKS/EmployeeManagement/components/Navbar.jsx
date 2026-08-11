import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">EMS</div>
      
      <div className="navbar-links">
        {user && (
          <>
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
              Dashboard
            </NavLink>
            {user.role === 'admin' && (
              <NavLink to="/employees" className={({ isActive }) => isActive ? 'active' : ''}>
                Manage Employees
              </NavLink>
            )}
          </>
        )}
      </div>

      {user && (
        <div className="navbar-user-info">
          <span className="navbar-user-name">{user.name}</span>
          <span className={`navbar-user-role ${user.role}`}>{user.role}</span>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
