import './footer.css'
import logo from '../../assets/logo/fresno-logo-right.png'
import { Link, useNavigate } from 'react-router'

export function Footer() {
    const navigate = useNavigate()

    const handleClick = (e, link) => {
        window.scrollTo(0, 0)
    }

    return (
        <footer className="main-footer">
            <div className="container">
                <div className="footer-top">
                
                <div className="footer-col footer-brand">
                    <img className="footer-logo" src={logo} alt="logo de la escuela" />
                    <p>Un espacio dedicado a la enseñanza musical de calidad para todas las edades y niveles en un entorno único.</p>
                </div>

                <div className="footer-col">
                    <h4>Navegación</h4>
                    <ul className="footer-links">
                    <li><a href="#nuestra-escuela">Conócenos</a></li>
                    <li><a href="#materias">Materias</a></li>
                    <li><a href="#profesores">Profesores</a></li>
                    <li><a href="#abrsm">Titulación oficial</a></li>
                    <li><a href="#contacto">Contacto</a></li>
                    </ul>
                </div>


                <div className="footer-col">
                    <h4>Certificaciones</h4>
                    <ul className="footer-links">
                    <li><a href="#abrsm">Exámenes ABRSM</a></li>
                    </ul>
                </div>

                

                </div>

                <div className="footer-bottom">
                <p>&copy; 2026 Escuela de Música Fuente del Fresno. Todos los derechos reservados.</p>
                <div className="legal-links">
                    <Link to="/aviso-legal/" onClick={handleClick}>Aviso Legal</Link>
                    <Link to="/politica-de-privacidad/" onClick={handleClick}>Política de Privacidad</Link>
                    <Link to="/cookies/" onClick={handleClick}>Cookies</Link>
                </div>
                </div>
            </div>
        </footer>
    )
}