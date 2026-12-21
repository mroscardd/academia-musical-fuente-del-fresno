import './navBar.css'
import logo1 from '../../assets/logo/fresno-logo-left.png'
import logo2 from '../../assets/logo/fresno-logo-right.png'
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
                <a href={import.meta.env.BASE_URL} className="logo">
                    <div className="logo-container">
                        <img className="logo1"src={logo1} alt="logotipo academia fuente del fresno" />
                        <div className="logo2-wrapper">
                            <img className="logo2" src={logo2} alt="logotipo academia fuente del fresno" />
                        </div>
                    </div>
                </a>
                <nav className="nav-menu">
                <button type="button" className={`hamburguer-btn ${isVisible? "hamburguer-scale": "" }`} onClick={toggleVisible}>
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
                <div>
                    <button type="button" className={`close-btn ${isVisible? "close-btn-scale": "" }`} onClick={toggleVisible}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="Close-Circle--Streamline-Solar" height="24" width="24">
                        <style>fill="none"</style>
                        <g id="Line Duotone/Essentional UI/Close Circle">
                            <path id="Vector" stroke="#948f8f" d="M12 22c5.5228 0 10 -4.4772 10 -10 0 -5.52285 -4.4772 -10 -10 -10C6.47715 2 2 6.47715 2 12c0 5.5228 4.47715 10 10 10Z" strokeWidth="1.5"></path>
                            <path id="Vector_2" stroke="#ececec" strokeLinecap="round" d="M14.5 9.50002 9.50002 14.5M9.5 9.5l5 4.9999" strokeWidth="1.5"></path>
                        </g>
                    </svg>
                    </button>
                    <ul className={isVisible? 'container-mobile nav-links' : 'nav-links container-mobile nav-unmount'}>
                        <li><a href="#nuestra-escuela" onClick={resetHamburger}>Conócenos</a></li>
                        <li><a href="#materias" onClick={resetHamburger}>Materias</a></li>
                        <li><a href="#profesores" onClick={resetHamburger}>Profesores</a></li>
                        <li><a href="#abrsm" onClick={resetHamburger}>Titulación oficial</a></li>
                        <div className="cont-btn">
                            <li><a href="#contacto" className="btn-nav" onClick={resetHamburger}>Contacto</a></li>
                        </div>
                    </ul>
                </div>
                </nav>
            </div>
        </header>
    )
}
