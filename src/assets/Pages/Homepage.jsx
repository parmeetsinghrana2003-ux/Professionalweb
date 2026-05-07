import React from 'react'
import Menubar from '../../components/Menubar'
import Contentcard from '../../components/Contentcard'
import Minicard from '../../components/Minicard'
import Card from '../../components/Card'
import Footer from '../../components/Footer'

function Homepage() {
  return (
    <>
        <Menubar/>
        <Contentcard/>
        <Minicard/>
        <Card/>
        <Footer/>
    </>
  )
}

export default Homepage
