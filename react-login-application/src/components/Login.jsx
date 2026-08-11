import React, { useState } from 'react'

const Login = ({data,setLogged,setUser}) => {
    const [ form, setForm] = useState({username:'',password:'',role:''});
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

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
                setError("Invalid credentials");
            }
        }else{
            setError("No users found");
        }
        setForm({username:'',password:'',role:''});
    }
    return (
        <div className="login-container">
            <div className="card login-card">
                <h2>Welcome Back</h2>
                <p>Please enter your credentials to login</p>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username (Email or Mobile)</label>
                        <input 
                            id="username"
                            type="text" 
                            name="username" 
                            value={form.username} 
                            onChange={handleChange} 
                            placeholder="Enter email or mobile"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <div className="password-input-wrapper">
                            <input 
                                id="password"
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
                        <label htmlFor="role">Role</label>
                        <select 
                            id="role"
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

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>
                        Login
                    </button>
                </form>

                {error && (
                    <div style={{ marginTop: '15px', textAlign: 'center' }}>
                        <span style={{ color: 'var(--danger)', fontSize: '0.9rem', fontWeight: '500' }}>
                            {error}
                        </span>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Login