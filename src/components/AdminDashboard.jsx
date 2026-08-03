import React, { useState } from 'react'
import axios from 'axios'
import Form from './Form'

const AdminDashboard = ({ data, user, setLogged, fetchData }) => {
    const [addUserActive, setAddUserActive] = useState(false);
    const [updateData, setUpdateData] = useState({ name: '', email: '', mobile: '', password: '', role: '' })
    const [updateActive, setUpdateActive] = useState(false);
    
    // Search and filter states
    const [searchQuery, setSearchQuery] = useState('');
    const [roleFilter, setRoleFilter] = useState('');
    
    // Password toggle for inline edit
    const [showPassword, setShowPassword] = useState(false);

    const handleDelete = async (object) => {
        if (window.confirm(`Are you sure you want to delete ${object.name}?`)) {
            try {
                await axios.delete(`http://localhost:8080/users/${object.id}`);
                fetchData();
            } catch (error) {
                console.error("Failed to delete user", error);
            }
        }
    }

    const handleSave = async (object) => {
        try {
            await axios.put(`http://localhost:8080/users/${object.id}`, updateData);
            setUpdateActive(false);
            fetchData();
        } catch (error) {
            console.error("Failed to update user", error);
        }
    }

    const handleUpdate = (object) => {
        setUpdateActive(true);
        setUpdateData(object);
        setShowPassword(false); // Reset password visibility toggle when editing starts
    }

    // Filter data based on search query and role selection
    const filteredUsers = data.filter(item => {
        const matchesSearch = 
            (item.name && item.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (item.email && item.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (item.mobile && item.mobile.toString().includes(searchQuery));
        
        const matchesRole = roleFilter === '' || item.role === roleFilter;
        
        return matchesSearch && matchesRole;
    });

    return (
        <div className="dashboard-container card">
            {/* Header Area */}
            <div className="dashboard-header">
                <div className="dashboard-title">
                    <h1>Hello Admin, <span>{user.name}</span></h1>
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

            {/* Controls: Search and Filter */}
            <div className="controls-row">
                <div className="search-input-wrapper">
                    <span className="search-icon">🔍</span>
                    <input 
                        type="text" 
                        placeholder="Search by name, email, or mobile..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                
                <select 
                    className="filter-select"
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                >
                    <option value="">All Roles</option>
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                </select>

                <button className="btn btn-primary btn-sm" style={{ width: 'auto' }} onClick={() => setAddUserActive(true)}>
                    + Add User
                </button>
            </div>

            {/* Table Area */}
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>Password</th>
                            <th>Role</th>
                            <th style={{ width: '160px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            filteredUsers.length > 0 ? (
                                filteredUsers.map(item => (
                                    <tr key={item.id}>
                                        <td>
                                            {
                                                updateActive && updateData.id == item.id ? (
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        value={updateData.name}
                                                        onChange={(e) => setUpdateData({ ...updateData, [e.target.name]: e.target.value })}
                                                    />
                                                ) : (
                                                    item.name
                                                )
                                            }
                                        </td>

                                        <td>
                                            {
                                                updateActive && updateData.id == item.id ? (
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        value={updateData.email}
                                                        onChange={(e) => setUpdateData({ ...updateData, [e.target.name]: e.target.value })}
                                                    />
                                                ) : (
                                                    item.email
                                                )
                                            }
                                        </td>
                                        <td>
                                            {
                                                updateActive && updateData.id == item.id ? (
                                                    <input
                                                        type="number"
                                                        name="mobile"
                                                        value={updateData.mobile}
                                                        onChange={(e) => setUpdateData({ ...updateData, [e.target.name]: e.target.value })}
                                                    />
                                                ) : (
                                                    item.mobile
                                                )
                                            }
                                        </td>
                                        <td>
                                            {
                                                updateActive && updateData.id == item.id ? (
                                                    <div className="password-input-wrapper">
                                                        <input
                                                            type={showPassword ? "text" : "password"}
                                                            name="password"
                                                            value={updateData.password}
                                                            onChange={(e) => setUpdateData({ ...updateData, [e.target.name]: e.target.value })}
                                                            style={{ paddingRight: '50px' }}
                                                        />
                                                        <button 
                                                            type="button" 
                                                            className="password-toggle-btn"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            style={{ padding: '2px 6px', right: '4px', fontSize: '0.75rem', height: '24px' }}
                                                        >
                                                            {showPassword ? "Hide" : "Show"}
                                                        </button>
                                                    </div>
                                                ) : (
                                                    item.password
                                                )
                                            }
                                        </td>
                                        <td>
                                            {
                                                updateActive && updateData.id == item.id ? (
                                                    <select name="role" value={updateData.role} onChange={(e) => setUpdateData({ ...updateData, [e.target.name]: e.target.value })}>
                                                        <option value="">Select Role</option>
                                                        <option value="admin">Admin</option>
                                                        <option value="user">User</option>
                                                    </select>
                                                ) : (
                                                    <span className="role-tag">
                                                        {item.role}
                                                    </span>
                                                )
                                            }
                                        </td>
                                        <td>
                                            {
                                                updateActive && updateData.id == item.id ? (
                                                    <div className="action-buttons">
                                                        <button className="btn btn-success btn-sm" onClick={() => handleSave(item)}>Save</button>
                                                        <button className="btn btn-outline btn-sm" onClick={() => { setUpdateActive(false); setShowPassword(false); }}>Cancel</button>
                                                    </div>
                                                ) : (
                                                    <div className="action-buttons">
                                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item)}>Delete</button>
                                                        <button className="btn btn-outline btn-sm" onClick={() => handleUpdate(item)}>Update</button>
                                                    </div>
                                                )
                                            }
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                                        No users found
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>

            {addUserActive && (
                <Form fetchData={fetchData} setAddUserActive={setAddUserActive} />
            )}
        </div>
    )
}

export default AdminDashboard
