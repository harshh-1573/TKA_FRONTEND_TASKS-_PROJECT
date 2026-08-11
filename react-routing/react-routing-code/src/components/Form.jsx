import React, { useState } from 'react';
import axios from 'axios';

const Form = ({setAddData, setRefreshData}) => {

    const [form, setForm] = useState({
        name: '',
        number: '',
        age: '',
        role: 'user',
        password: '',
        image: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        await axios.post(`http://localhost:8080/users`,form);
        setAddData(false);
        setRefreshData(prev=>!prev);
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>

                <div>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    Number:
                    <input
                        type="text"
                        name="number"
                        value={form.number}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    Age:
                    <input
                        type="number"
                        name="age"
                        value={form.age}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    Role:
                    <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                <div>
                    Password:
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    Image URL:
                    <input
                        type="text"
                        name="image"
                        value={form.image}
                        onChange={handleChange}
                        placeholder="https://example.com/image.jpg"
                    />
                </div>

                <button type="submit">
                    Add User
                </button>

            </form>
        </div>
    );
};

export default Form;