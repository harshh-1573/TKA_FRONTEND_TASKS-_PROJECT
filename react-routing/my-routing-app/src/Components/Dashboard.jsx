import React from 'react'
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

    function logout() {

        localStorage.removeItem("token");

        navigate("/login");

    }

    return (
        <>
            <h1> welcome to the Dashboard</h1>

            <button onClick={logout}>
                Logout
            </button>
        </>
    );
}

export default Dashboard