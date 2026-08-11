import React, { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import UserDashboard from './UserDashboard';
import AdminDashboard from './AdminDashboard';

const Dashboard = () => {
    const navigate = useNavigate();
    const {username} = useParams();
    const location = useLocation();
    const[userList, setUserList] = useState(location.state.admin);

    return (
        <div>
            <h1>Welcome {username} and role is {location.state.role}</h1>
            {
                location.state.user.role=="admin"?
                <AdminDashboard userList = {userList} setUserList={setUserList} />:
                <UserDashboard user={location.state.user} />
            }
            <button type="button" onClick={()=>(localStorage.removeItem("isLoggedIn"),navigate("/login"))}>
                Logout
            </button>
        </div>
    )
}

export default Dashboard