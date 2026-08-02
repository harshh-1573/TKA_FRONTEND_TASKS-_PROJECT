import React from 'react'

const UserDashboard = ({data, user, setLogged}) => {

   return (
        <div className="dashboard">
            <button className="logout-btn" onClick={() => setLogged(false)}>Logout</button>
            <h1>Hello User<span style={{color:'blue',fontFamily:"italic",fontWeight:"600"}}>{user.name}</span></h1>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map(item=>(
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.mobile}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>

        </div>
    )
}

export default UserDashboard