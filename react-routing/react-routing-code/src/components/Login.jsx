import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [form, setForm] = useState({username:'',password:''});
    const navigate = useNavigate();
    const handleChange=(e)=>{
        const {name, value} = e.target;
        setForm({...form,[name]:value});
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();

        const response = await axios.get(`http://localhost:8080/users`);
        const users = response.data;
        
        const userFound = users.find(item=>item.name==form.username && item.password ==form.password);

        if(userFound){
            localStorage.setItem("isLoggedIn",true);
            navigate(`/dashboard/${form.username}`,{
                state:{
                    user: userFound,
                    admin: users
                }
            });

        }else{
            alert("invalid credential");
        }
        setForm({username:'',password:''});
        
    }
    return (
        <div>Login

            <form onSubmit={handleSubmit}>
                <div>Username:
                    <input type="text" name="username" value={form.username} onChange={handleChange}/>
                </div>
                <div>Password:
                    <input type="password" name="password" value={form.password} onChange={handleChange}/>
                </div>

                <button>Login</button>

            </form>
        </div>
    )
}

export default Login