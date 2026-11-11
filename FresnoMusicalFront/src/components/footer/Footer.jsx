import './footer.css'

export function Footer() {
    return (
        <footer className="main-footer">
            <div className="container">
                <div className="footer-top">
                
                <div className="footer-col footer-brand">
                    <h3>Escuela de Música Fuente del Fresno</h3>
                    <p>Un espacio dedicado a la enseñanza musical de calidad para todas las edades y niveles en un entorno único.</p>
                </div>

                <div className="footer-col">
                    <h4>Navegación</h4>
                    <ul className="footer-links">
                    <li><a href="#materias">Materias</a></li>
                    <li><a href="#profesores">Profesores</a></li>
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
                    <a href="#">Aviso Legal</a>
                    <a href="#">Política de Privacidad</a>
                    <a href="#">Cookies</a>
                </div>
                </div>
            </div>
        </footer>
    )
}