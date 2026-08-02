import React,{useState} from 'react'
import axios from 'axios';

const Form = ({fetchData, setAddUserActive}) => {
    const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', role: '' });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post(`http://localhost:8080/users`, form);

        setForm({name: '', email: '', mobile: '', password: '', role: ''});
        setAddUserActive(false);
        fetchData();
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>Name:
                    <input type="text" name="name" value={form.name} onChange={handleChange} />
                </div>
                <div>Email:
                    <input type="email" name="email" value={form.email} onChange={handleChange} />
                </div>
                <div>Mobile:
                    <input type="number" name="mobile" value={form.mobile} onChange={handleChange} />
                </div>
                <div>Password:
                    <input type="password" name="password" value={form.password} onChange={handleChange} />
                </div>
                <div>Role:
                    <select name="role" value={form.role} onChange={handleChange}>
                        <option value="">Select Role</option>
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                    </select>
                </div>
                <button>Add Data</button>
            </form>
        </div>
    )
}

export default Form