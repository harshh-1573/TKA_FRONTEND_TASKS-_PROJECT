import React, { useState } from 'react'
import axios from 'axios';

const Form = ({ fetchData, setAddUserActive }) => {
    const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', role: '' });
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            await axios.post(`http://localhost:8080/users`, form);
            setForm({ name: '', email: '', mobile: '', password: '', role: '' });
            setAddUserActive(false);
            fetchData();
        } catch (error) {
            console.error("Failed to add user", error);
        }
    }

    return (
        <div className="card add-user-card">
            <h3>Add New User</h3>
            
            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="form-group">
                        <label htmlFor="form-name">Name</label>
                        <input 
                            id="form-name"
                            type="text" 
                            name="name" 
                            value={form.name} 
                            onChange={handleChange} 
                            placeholder="Enter name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="form-email">Email</label>
                        <input 
                            id="form-email"
                            type="email" 
                            name="email" 
                            value={form.email} 
                            onChange={handleChange} 
                            placeholder="Enter email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="form-mobile">Mobile</label>
                        <input 
                            id="form-mobile"
                            type="number" 
                            name="mobile" 
                            value={form.mobile} 
                            onChange={handleChange} 
                            placeholder="Enter mobile"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="form-password">Password</label>
                        <div className="password-input-wrapper">
                            <input 
                                id="form-password"
                                type={showPassword ? "text" : "password"} 
                                name="password" 
                                value={form.password} 
                                onChange={handleChange} 
                                placeholder="Enter password"
                                required
                            />
                            <button 
                                type="button" 
                                className="password-toggle-btn"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="form-role">Role</label>
                        <select 
                            id="form-role"
                            name="role" 
                            value={form.role} 
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Role</option>
                            <option value="admin">Admin</option>
                            <option value="user">User</option>
                        </select>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="btn btn-outline btn-sm" style={{ width: 'auto' }} onClick={() => setAddUserActive(false)}>
                        Cancel
                    </button>
                    <button type="submit" className="btn btn-primary btn-sm" style={{ width: 'auto' }}>
                        Add User
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Form