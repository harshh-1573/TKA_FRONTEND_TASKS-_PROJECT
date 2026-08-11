import React from 'react'

const UserDashboard = ({data, user, setLogged}) => {

    return (
        <div className="dashboard-container card">
            {/* Header Area */}
            <div className="dashboard-header">
                <div className="dashboard-title">
                    <h1>Hello User, <span>{user.name}</span></h1>
                </div>
                
                {/* Simple Profile Indicator */}
                <div className="user-profile-bar">
                    <span className="user-info">Logged in: <strong>{user.name}</strong></span>
                    <span className="role-tag">{user.role}</span>
                    <button className="btn btn-outline btn-sm" style={{ padding: '4px 10px', fontSize: '0.8rem' }} onClick={() => setLogged(false)}>
                        Logout
                    </button>
                </div>
            </div>

            {/* Table Area */}
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.length > 0 ? (
                                data.map(item=>(
                                    <tr key={item.id}>
                                        <td>{item.name}</td>
                                        <td>{item.email}</td>
                                        <td>{item.mobile}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                                        No users found
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default UserDashboard