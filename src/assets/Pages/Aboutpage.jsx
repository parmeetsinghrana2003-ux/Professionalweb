import React from 'react'
import Menubar from '../../components/Menubar'
import About from '../../components/About'
import Excellencesec from '../../components/Excellencesec'
import Professionalcerti from '../../components/Professionalcerti'
import Skillsection1 from '../../components/Skillsection1'
import Footer from '../../components/Footer'
import Clientsec from '../../components/Clientsec'

function Aboutpage() {
  return (
    <>
        <Menubar/>
        <About/>
        <Skillsection1/>
        <Professionalcerti/>
        <Excellencesec/>
        <Clientsec/>
        <Footer/>

    </>
  )
}

export default Aboutpage
