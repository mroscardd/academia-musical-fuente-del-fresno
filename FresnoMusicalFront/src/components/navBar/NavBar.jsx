import './navbar.css'

export function NavBar() {
    return (
        <header className="main-header" id="navbar">
            <div className="container navbar-container">
                <a href="#" className="logo">
                Escuela <span>Fuente del Fresno</span>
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