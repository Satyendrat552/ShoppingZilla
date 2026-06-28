import React from 'react'
import {Routes,Route} from "react-router-dom"
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import Shop from './Pages/Shop'
import About from './Pages/About'
import Login from './Pages/Login'
import Register from './Pages/Register'



const App = () => {
  return (
    <div>
      <Navbar/>
    
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
     
    </div>
  )
}

export default App