import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import UserRegister from '../pages/user/Register'
import UserLogin from '../pages/user/Login'
import PartnerRegister from '../pages/partner/Register'
import PartnerLogin from '../pages/partner/Login'
import Home from '../pages/general/Home'
import CreateFood from '../pages/food-partner/CreateFood'
import Profile from '../pages/food-partner/Profile'

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path='/user/registration' element={<UserRegister/>} />
        <Route path='/user/login' element={<UserLogin/>} />
        <Route path='/food-partner/register' element={<PartnerRegister/>} />
        <Route path='/food-partner/login' element={<PartnerLogin/>} />
        <Route path='/' element={<Home/>} />
        <Route path='food-partner/:id' element={<Profile/>}/>
        <Route path="/create-food" element={<CreateFood/>}/>
      </Routes>
    </Router>
  )
}
