import { useState } from 'react'
import { NavBar } from './components/navBar/NavBar.jsx'
import { Footer } from './components/footer/Footer.jsx'
import { MainPage } from './pages/MainPage.jsx'


function App() {

  return (
    <>
      <NavBar />
      <MainPage />
      <Footer />
    </>
  )
}

export default App
