import './hero.css'

export function Hero() {
    return (
        <section className="hero-section">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <span className="hero-tag">Escuela de Música • Fuente del Fresno</span>
                <h1>Despierta tu sensibilidad musical en un espacio único</h1>
                <p>Clases personalizadas de instrumentos, canto y lenguaje musical para todas las edades y niveles.</p>
                <div className="hero-buttons">
                <a href="#materias" className="btn btn-primary">Ver Materias</a>
                <a href="#contacto" className="btn btn-secondary">Contacto</a>
                </div>
            </div>
        </section>
    )
}