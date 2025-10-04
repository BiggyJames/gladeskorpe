import { useState } from 'react'
import './App.css'
import Navigation from './components/navigation/Navigation'
import Routes from './utils/Routes'
import Footer from './components/footer/Footer'

function App() {

  return (
    <>
      <Navigation/>
      <Routes/>
      <Footer/>
    </>
  )
}

export default App
