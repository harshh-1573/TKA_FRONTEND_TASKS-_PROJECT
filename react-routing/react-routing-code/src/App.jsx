import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Setting from './components/Setting'
import Navbar from './components/Navbar'
import ProtectedRouting from './components/ProtectedRouting'

const App = () => {

  return (
    <div>

      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRouting />}>
          <Route path="/dashboard/:username" element={<Dashboard />}>
            <Route path="setting" element={<Setting />} />
          </Route>
        </Route>
      </Routes>
    </div>
  )
}

export default App