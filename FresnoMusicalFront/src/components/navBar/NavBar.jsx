import './navBar.css'
import logo1 from '../../assets/logo/logo-escuela-part1.png'
import logo2 from '../../assets/logo/logo-escuela-part2.png'
import { useState, useEffect } from 'react'


export function NavBar() {

    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(()=> {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }
        }
        window.addEventListener('scroll', handleScroll)
        
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }

        }, [])
    

    return (
        <header className={isScrolled? 'main-header scrolled' : 'main-header'} id="navbar">
            <div className="container navbar-container">
                <a href="#" className="logo">
                    <div className="logo-container">
                        <img className="logo1"src={logo1} alt="logotipo academia fuente del fresno" style={{height:"50px"}}/>
                        <div class="logo2-wrapper">
                            <img className="logo2" src={logo2} alt="logotipo academia fuente del fresno" style={{height:"50px"}}/>
                        </div>
                    </div>
                </a>
                <nav className="nav-menu">
                <ul className="nav-links">
                    <li><a href="#materias">Materias</a></li>
                    <li><a href="#profesores">Profesores</a></li>
                    <li><a href="#abrsm">Titulación oficial</a></li>
                    <li><a href="#contacto" className="btn-nav">Contacto</a></li>
                </ul>
                </nav>
            </div>
        </header>
    )
}