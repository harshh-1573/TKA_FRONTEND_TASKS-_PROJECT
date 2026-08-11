import React from 'react'

const UserDashboard = ({ user }) => {

    return (
        <div>


            <div>

                <img
                    src={user.image}
                    alt={user.name}
                    height="150"
                    width="150"
                />

            </div>
            <table border={2}>
                <thead>
                    <tr>
                        
                        <th>Name</th>
                        <th>Number</th>
                        <th>Age</th>
                        <th>Role</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        
                        <td>{user.name}</td>
                        <td>{user.number}</td>
                        <td>{user.age}</td>
                        <td>{user.role}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default UserDashboard