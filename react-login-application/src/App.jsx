import React, { useEffect, useState } from 'react'
import Login from './components/Login'
import axios from 'axios';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';


const App = () => {
  const [data, setData] = useState([]);
  const [logged, setLogged] = useState(false);
  const [user, setUser] = useState(null);
  

  const fetchData = async () => {
    const response = await axios.get(`http://localhost:8080/users`);
    setData(response.data);
  }

  useEffect(() => {
    fetchData();
  }, [])

  return (
    <div>
      {logged ? (
        user.role == "admin" ? (

          <AdminDashboard data={data}
            user={user} 
            setLogged={setLogged}
            fetchData={fetchData}
          />
        ) : (
          <UserDashboard data={data} user={user} setLogged={setLogged} />
        )
      ) :
        (
          <Login data={data} setLogged={setLogged} setUser={setUser} />
        )
      }
    </div>
  )
}

export default App