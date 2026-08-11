import React from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();
  const { user } = useOutletContext();

  const handleGoHome = () => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/employees');
      } else {
        navigate('/dashboard');
      }
    } else {
      navigate('/');
    }
  };

  return (
    <div className="unauthorized-container">
      <h1>403</h1>
      <h2>Access Denied</h2>
      <p>You do not have authorization to view this page.</p>
      <button onClick={handleGoHome}>Go to Home</button>
    </div>
  );
};

export default Unauthorized;
