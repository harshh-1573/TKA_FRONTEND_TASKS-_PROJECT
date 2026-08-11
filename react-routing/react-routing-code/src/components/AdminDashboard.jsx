import React, { useEffect, useState } from 'react'
import Form from './Form';
import axios from 'axios';

const AdminDashboard = ({ userList, setUserList }) => {

    const [updateActive, setUpdateActive] = useState(false);
    const [updateData, setUpdateData] = useState(null);
    const [addData, setAddData] = useState(false);
    const [refreshData, setRefreshData] = useState(false);
    useEffect(() => {
        async function fetchData() {
            const response = await axios.get(`http://localhost:8080/users`);
            const data = response.data;
            setUserList(data);
        }
        fetchData();
    }, [updateActive, updateData, refreshData])

    const handleUpdate = (object) => {
        setUpdateActive(true);
        setUpdateData(object);
    }
    const handleSave = async () => {
        await axios.put(`http://localhost:8080/users/${updateData.id}`, updateData);
        setUpdateActive(false);
        setUpdateData(null);
    }

    const handleDelete = async (object) => {
        await axios.delete(`http://localhost:8080/users/${object.id}`);
        setRefreshData(prev => !prev);
    }

    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Number</th>
                        <th>Age</th>
                        <th>Role</th>
                        <th>Password</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        userList.map(item => (
                            <tr key={item.id}>
                                <td>
                                    {
                                        updateActive && updateData.id === item.id ? (
                                            <input
                                                type="text"
                                                name="image"
                                                value={updateData.image}
                                                onChange={(e) =>
                                                    setUpdateData({
                                                        ...updateData,
                                                        [e.target.name]: e.target.value
                                                    })
                                                }
                                            />
                                        ) : (
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                height="150"
                                                width="150"
                                            />
                                        )
                                    }
                                </td>
                                <td>
                                    {
                                        updateActive && updateData.id == item.id ? (
                                            <input type="text"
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
                                        updateActive && updateData.id === item.id ? (
                                            <input
                                                type="text"
                                                name="number"
                                                value={updateData.number}
                                                onChange={(e) =>
                                                    setUpdateData({
                                                        ...updateData,
                                                        [e.target.name]: e.target.value
                                                    })
                                                }
                                            />
                                        ) : (
                                            item.number
                                        )
                                    }
                                </td>
                                <td>
                                    {
                                        updateActive && updateData.id === item.id ? (
                                            <input
                                                type="number"
                                                name="age"
                                                value={updateData.age}
                                                onChange={(e) =>
                                                    setUpdateData({
                                                        ...updateData,
                                                        [e.target.name]: e.target.value
                                                    })
                                                }
                                            />
                                        ) : (
                                            item.age
                                        )
                                    }
                                </td>
                                <td>
                                    {
                                        updateActive && updateData.id === item.id ? (
                                            <select
                                                name="role"
                                                value={updateData.role}
                                                onChange={(e) =>
                                                    setUpdateData({
                                                        ...updateData,
                                                        [e.target.name]: e.target.value
                                                    })
                                                }
                                            >
                                                <option value="admin">Admin</option>
                                                <option value="user">User</option>
                                            </select>
                                        ) : (
                                            item.role
                                        )
                                    }

                                </td>
                                <td>
                                    {
                                        updateActive && updateData.id === item.id ? (
                                            <input
                                                type="text"
                                                name="password"
                                                value={updateData.password}
                                                onChange={(e) =>
                                                    setUpdateData({
                                                        ...updateData,
                                                        [e.target.name]: e.target.value
                                                    })
                                                }
                                            />
                                        ) : (
                                            item.password
                                        )
                                    }
                                </td>
                                <td>
                                    {
                                        updateActive && updateData.id == item.id ?
                                            (
                                                <button onClick={handleSave}>Save</button>
                                            ) :
                                            (
                                                <section>
                                                    <button type="button"
                                                        onClick={() => handleDelete(item)}
                                                    >Delete</button>

                                                    <button type="button"
                                                        onClick={() => handleUpdate(item)}
                                                    >Update</button>
                                                </section>
                                            )
                                    }
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
            <button onClick={() => setAddData(true)}>Add Employee</button>
            {
                addData ? <Form setAddData={setAddData} setRefreshData={setRefreshData} /> : ""
            }

        </div>
    )
}

export default AdminDashboard