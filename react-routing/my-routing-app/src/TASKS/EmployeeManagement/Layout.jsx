import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import './EmployeeManagement.css';

const Layout = () => {
  const [user, setUser] = useState(null);

  return (
    <div className="employee-app">
      <Navbar user={user} setUser={setUser} />
      <main className="main-content">
        <Outlet context={{ user, setUser }} />
      </main>
    </div>
  );
};

export default Layout;
