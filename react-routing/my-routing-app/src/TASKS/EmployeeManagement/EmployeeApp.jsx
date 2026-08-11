import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Employees from './pages/Employees.jsx';
import ViewEmp from './pages/ViewEmp.jsx';
import EditEmp from './pages/EditEmp.jsx';
import Unauthorized from './pages/Unauthorized.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '',
        element: <Login />
      },
      {
        path: 'dashboard',
        element: (
          <ProtectedRoute allowedRoles={['admin', 'employee']}>
            <Dashboard />
          </ProtectedRoute>
        )
      },
      {
        path: 'employees',
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <Employees />
          </ProtectedRoute>
        )
      },
      {
        path: 'employee/:id',
        element: (
          <ProtectedRoute allowedRoles={['admin', 'employee']}>
            <ViewEmp />
          </ProtectedRoute>
        )
      },
      {
        path: 'employee/edit/:id',
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <EditEmp />
          </ProtectedRoute>
        )
      },
      {
        path: 'unauthorized',
        element: <Unauthorized />
      }
    ]
  }
]);

const EmployeeApp = () => {
  return <RouterProvider router={router} />;
};

export default EmployeeApp;
