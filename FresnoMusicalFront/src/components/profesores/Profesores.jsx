import './profesores.css'

export function Profesores() {
    return (
       <section id="profesores" className="profesores-section">
            <div className="container">
                <div className="section-title">
                <h2>Nuestro Equipo Docente</h2>
                <p>Músicos apasionados y titulados dedicados a guiarte en tu aprendizaje</p>
                </div>
                
                <div className="profesores-grid">
                <div className="profesor-card">
                    <div className="profesor-img-wrapper">
                    <img src="URL_FOTO_PROFESOR_1.jpg" alt="Nombre del Profesor" className="profesor-img"/>
                    </div>
                    <div className="profesor-info">
                    <span className="profesor-especialidad">Piano & ABRSM</span>
                    <h3>Elena Martínez</h3>
                    <p>Titulada Superior por el Real Conservatorio Superior de Música de Madrid. Especialista en pedagogía pianística y preparación internacional.</p>
                    </div>
                </div>

                <div className="profesor-card">
                    <div className="profesor-img-wrapper">
                    <img src="URL_FOTO_PROFESOR_2.jpg" alt="Nombre del Profesor" className="profesor-img"/>
                    </div>
                    <div className="profesor-info">
                    <span className="profesor-especialidad">Guitarra & Lenguaje Musical</span>
                    <h3>Carlos Ruiz</h3>
                    <p>Guitarrista clásico y moderno con amplia experiencia en escenarios y conservatorios. Apasionado por la improvisación y el repertorio contemporáneo.</p>
                    </div>
                </div>

                <div className="profesor-card">
                    <div className="profesor-img-wrapper">
                    <img src="URL_FOTO_PROFESOR_3.jpg" alt="Nombre del Profesor" className="profesor-img"/>
                    </div>
                    <div className="profesor-info">
                    <span className="profesor-especialidad">Batería & Percusión</span>
                    <h3>David Gómez</h3>
                    <p>Baterista profesional de sesión. Combina la técnica rítmica moderna con metodologías dinámicas para todos los niveles y edades.</p>
                    </div>
                </div>

                <div className="profesor-card">
                    <div className="profesor-img-wrapper">
                    <img src="URL_FOTO_PROFESOR_4.jpg" alt="Nombre del Profesor" className="profesor-img"/>
                    </div>
                    <div className="profesor-info">
                    <span className="profesor-especialidad">Canto & Técnica Vocal</span>
                    <h3>Sofía Valdés</h3>
                    <p>Soprano y coach vocal especializada en salud vocal, colocación de la voz y expresión escénica para estilos líricos y modernos.</p>
                    </div>
                </div>

                <div className="profesor-card">
                    <div className="profesor-img-wrapper">
                    <img src="URL_FOTO_PROFESOR_5.jpg" alt="Nombre del Profesor" className="profesor-img"/>
                    </div>
                    <div className="profesor-info">
                    <span className="profesor-especialidad">Viento Madera & Iniciación</span>
                    <h3>Marc Dubois</h3>
                    <p>Especialista en clarinete y saxofón. Su enfoque fomenta el amor por la música de cámara y el disfrute instrumental desde el primer día.</p>
                    </div>
                </div>
                </div>
            </div>
        </section>
    )
}