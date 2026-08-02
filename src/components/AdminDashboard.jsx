import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import Form from './Form'


const AdminDashboard = ({ data, user, setLogged, fetchData }) => {
    const [filterData, setFilterData] = useState([]);
    const [addUserActive, setAddUserActive] = useState(false);
    const [updateData, setUpdateData] = useState({ name: '', email: '', mobile: '', password: '', role: '' })
    const [updateActive, setUpdateActive] = useState(false);
    useEffect(() => {
        setFilterData(data);
    }, []);



    const handleDelete = async (object) => {
        await axios.delete(`http://localhost:8080/users/${object.id}`);
        fetchData();
    }

    const handleSave = async (object) => {
        await axios.put(`http://localhost:8080/users/${object.id}`, updateData);
        setUpdateActive(false);
        fetchData();
    }
    const handleUpdate = (object) => {
        setUpdateActive(true);
        setUpdateData(object);
    }

    return (
        <div className="dashboard">
            <button className="logout-btn" onClick={() => setLogged(false)}>Logout</button>
            <div>
                <h1>Hello Admin  <span style={{color:'blue',fontFamily:"italic",fontWeight:"600"}}>{user.name}</span></h1>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>Password</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.map(item => (
                                <tr key={item.id}>
                                    <td>
                                        {
                                            updateActive&&updateData.id==item.id ? (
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
                                            updateActive&&updateData.id==item.id ? (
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
                                            updateActive&&updateData.id==item.id ? (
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
                                            updateActive&&updateData.id==item.id ? (
                                                <input
                                                    type="text"
                                                    name="password"
                                                    value={updateData.password}
                                                    onChange={(e) => setUpdateData({ ...updateData, [e.target.name]: e.target.value })}
                                                />
                                            ) : (
                                                item.password
                                            )
                                        }
                                    </td>
                                    <td>
                                        {
                                            updateActive&&updateData.id==item.id ? (
                                                <div>Role:
                                                    <select name="role" value={updateData.role} onChange={(e) => setUpdateData({ ...updateData, [e.target.name]: e.target.value })}>
                                                        <option value="">Select Role</option>
                                                        <option value="admin">Admin</option>
                                                        <option value="user">User</option>
                                                    </select>
                                                </div>
                                            ) : (
                                                item.role
                                            )
                                        }
                                    </td>
                                    <td>
                                        {
                                            updateActive&&updateData.id==item.id?(
                                                <button onClick={()=>handleSave(item)}>Save</button>
                                            ):(
                                                <div>
                                                    <button onClick={() => handleDelete(item)} >Delete</button>
                                                    <button onClick={() => handleUpdate(item)}>Update</button>
                                                </div>
                                            )
                                        }
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
                <button onClick={() => setAddUserActive(true)}>Add User</button>
            </div>
            {addUserActive ? (
                <Form fetchData={fetchData} setAddUserActive={setAddUserActive} />
            ) : ''
            }

        </div>
    )
}

export default AdminDashboard
