import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Login = ({data,setLogged,setUser}) => {
    const [ form, setForm] = useState({username:'',password:'',role:''});
    const [error, setError] = useState('');
   

    const handleChange=(e)=>{
        const{name,value}=e.target;
        setForm({...form,[name]:value});
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        const userFound = data.find(item => item.email == form.username || item.mobile == form.username);
        if(userFound){
            if(userFound.password == form.password && userFound.role == form.role){
                setLogged(true);
                setError('');
                setUser(userFound);
            }else{
                setError("Invalid credential");
            }
        }else{
            setError("No users found");
        }
        setForm({username:'',password:'',role:''});
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>Username:
                    <input type="text" name="username" value={form.username} onChange={handleChange} />
                </div>

                <div>Password:
                    <input type="password" name="password" value={form.password} onChange={handleChange} />
                </div>

                <div>Role:
                    <select name="role"  value={form.role} onChange={handleChange}>
                        <option value="">Select Role</option>
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                    </select>
                </div>
                <button>Login</button>
            </form>
            <section>
                <h2 style={{color:"red"}}>{error}</h2>
            </section>
        </div>
    )
}

export default Login