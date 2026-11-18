import { useState } from 'react'
import { Routes, Route} from 'react-router'
import { NavBar } from './components/navBar/NavBar.jsx'
import { Footer } from './components/footer/Footer.jsx'
import { MainPage } from './pages/MainPage.jsx'
import { LegalPage } from './pages/LegalPage.jsx'
import { PrivacidadPage } from './pages/PrivacidadPage.jsx'
import { CookiesPage } from './pages/CookiesPage.jsx'



function App() {

  return (
    <>
    
      <NavBar />
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/aviso-legal/" element={<LegalPage />} />
          <Route path="/politica-de-privacidad/" element={<PrivacidadPage />} />
          <Route path="/cookies/" element={<CookiesPage />} />
        </Routes>
      <Footer />
    
    </>
  )
}

export default App
