import React from 'react'
import { Outlet,Navigate } from 'react-router-dom';

const ProtectedRouting = () => {
    const token = localStorage.getItem("isLoggedIn");

    if(token!="true"){
        return <Navigate to="/login" />
    }

    return (
        <Outlet />
    )
}

export default ProtectedRouting