import React from 'react'
import { NavLink } from 'react-router-dom'
import './App.css'

const Navbar = () => {
  return (
  <div>


    <NavLink to='./'  >Home</NavLink>{"                   "}
    <NavLink to='/about'   >about</NavLink>{"               "}
    <NavLink to='/contact'   >contact</NavLink>{"           "}
    <NavLink to='/fashion'   >fashion</NavLink>{"            "}
    <NavLink to='/login'   >Login</NavLink>{"            "}
  </div>
  
  )
}

export default Navbar