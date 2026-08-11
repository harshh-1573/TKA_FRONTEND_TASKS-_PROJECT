import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import Navbar from './components/Navbar'

const App = () => {

  return (
    <div>
      <Navbar />
      <h1>Routing</h1>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
    </div>
  )
}

export default App