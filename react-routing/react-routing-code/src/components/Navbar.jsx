import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {

    return (
        <div style={{display:"flex",gap:"2rem"}}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/login">Login</NavLink>
            
        </div>
    )
}

export default Navbar