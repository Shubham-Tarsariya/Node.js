import React from 'react'
import Login from './pages/Login';
import { Routes, Route  } from 'react-router-dom';
import Home from './pages/Home';
import JoinUs from './pages/JoinUs';
import Profile from './pages/Profile';
import Edit from './pages/Edit';

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/joinus' element={<JoinUs />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/editprofile' element={<Edit />} />
      </Routes>
    </>
  )
}

export default App
