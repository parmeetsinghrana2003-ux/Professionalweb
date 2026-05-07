import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Homepage from '../assets/Pages/Homepage'
import Aboutpage from '../assets/Pages/Aboutpage'
import Services from '../assets/Pages/Services'
import Portfolio from '../assets/Pages/Portfolio'
import Teamhome from '../assets/Pages/Teamhome'
import Contectpage from '../assets/Pages/Contectpage'

function Menu() {
  return (
    <>
    <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Aboutpage />} />
        <Route path="/services" element={<Services/>}/>
       <Route path="/portfolio" element={<Portfolio/>}/>
       <Route path="/team" element={<Teamhome/>}/>
       <Route path='/contact' element={<Contectpage/>}/>
      </Routes>
    </>
  )
}

export default Menu
