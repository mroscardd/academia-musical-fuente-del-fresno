import './navBar.css'
import logo1 from '../../assets/logo/logo-escuela-part1.png'
import logo2 from '../../assets/logo/logo-escuela-part2.png'
import { useState, useEffect } from 'react'


export function NavBar() {

    const [isScrolled, setIsScrolled] = useState(false)
    const [isVisible, setIsVisible] = useState(false)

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

    useEffect(()=> {
        const handleWidth = () => {
            if(window.innerWidth > 768) {
                setIsVisible(false)
                
            } 
        }
        window.addEventListener('resize', handleWidth)
            return () => {
                window.removeEventListener('resize', handleWidth)
            }
        }, [])

    useEffect(()=> {

        const handleClick = (e) => {
            const navMobile = document.querySelector(".container-mobile")
            const btn = document.querySelector(".hamburguer-btn")
            const clickedNav = navMobile.contains(e.target)
            const clickedBtn = btn.contains(e.target)
    
            if (!clickedNav && isVisible && !clickedBtn) {
                setIsVisible(false)
            }  
        }
        
        window.addEventListener('click', handleClick)
        return () => {
            window.removeEventListener('click', handleClick)
        }

        }, [isVisible])

 


        const toggleVisible = (e) => {
            e.preventDefault()
            setIsVisible(prev => !prev)
        }

        const resetHamburger = (e) => {
                setIsVisible(false)
        }
    

    return (
        <header className={isScrolled || isVisible? 'main-header scrolled' : 'main-header'} id="navbar">
            <div className="container navbar-container">
                <a href="/" className="logo">
                    <div className="logo-container">
                        <img className="logo1"src={logo1} alt="logotipo academia fuente del fresno" />
                        <div className="logo2-wrapper">
                            <img className="logo2" src={logo2} alt="logotipo academia fuente del fresno" />
                        </div>
                    </div>
                </a>
                <nav className="nav-menu">
                <button type="button" className="hamburguer-btn" onClick={toggleVisible}>
                    <svg aria-hidden="true" fill="none" focusable="false" height="45" viewBox="0 0 20 18" width="40" 
                         className="harburguer-svg">
                        <path d="M3.75 14.5a.728.728 0 01-.534-.214.72.72 0 01-.216-.532c0-.21.072-.39.216-.535A.72.72 
                        0 013.75 13h12.5c.212 0 .39.072.534.214a.72.72 0 01.216.532c0 .21-.072.39-.216.535a.72.72 
                        0 01-.534.219H3.75zm0-3.75a.728.728 0 01-.534-.214.72.72 0 01-.216-.532c0-.21.072-.39.216-.535a.72.72 
                        0 01.534-.219h12.5c.212 0 .39.071.534.214a.72.72 0 01.216.532c0 
                        .21-.072.39-.216.535a.72.72 0 01-.534.219H3.75zm0-3.75a.728.728 
                        0 01-.534-.214A.72.72 0 013 6.254c0-.21.072-.39.216-.535A.72.72 
                        0 013.75 5.5h12.5c.212 0 .39.071.534.214a.72.72 0 01.216.532c0 .21-.072.39-.216.535A.72.72 0 
                        0116.25 7H3.75z" fill="rgb(182, 178, 178, 0.5)">
                    </path>
                    </svg>
                </button> 
                <ul className={isVisible? 'container-mobile nav-links' : 'nav-links container-mobile nav-unmount'}>
                    <li><a href="#materias" onClick={resetHamburger}>Materias</a></li>
                    <li><a href="#profesores" onClick={resetHamburger}>Profesores</a></li>
                    <li><a href="#abrsm" onClick={resetHamburger}>Titulación oficial</a></li>
                    <div className="cont-btn">
                        <li><a href="#contacto" className="btn-nav" onClick={resetHamburger}>Contacto</a></li>
                    </div>
                </ul>
                </nav>
            </div>
        </header>
    )
}