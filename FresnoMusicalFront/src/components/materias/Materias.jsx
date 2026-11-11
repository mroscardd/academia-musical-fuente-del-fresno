import './materias.css'

export function Materias() {
    return (
        <section id="materias" className="materias-section">
            <div className="container">
                <div className="section-title">
                <h2>Nuestras Materias</h2>
                <p>Encuentra el instrumento o disciplina que mejor se adapte a tu ritmo</p>
                </div>
                
                <div className="materias-grid">
                <div className="materia-card">
                    <div className="materia-icon">🎹</div>
                    <h3>Piano</h3>
                    <p>Técnica clásica y moderna, lectura musical y repertorio adaptado a todos los niveles.</p>
                </div>

                <div className="materia-card">
                    <div className="materia-icon">🎸</div>
                    <h3>Guitarra</h3>
                    <p>Acústica, eléctrica y clásica. Aprende acordes, improvisación y tus temas favoritos.</p>
                </div>

                <div className="materia-card">
                    <div className="materia-icon">🥁</div>
                    <h3>Batería y Cajón</h3>
                    <p>Desarrolla el sentido rítmico, la coordinación y la técnica instrumental desde cero.</p>
                </div>

                <div className="materia-card">
                    <div className="materia-icon">🎤</div>
                    <h3>Canto</h3>
                    <p>Control de la respiración, colocación de la voz, afinación y expresión escénica.</p>
                </div>

                <div className="materia-card">
                    <div className="materia-icon">🎵</div>
                    <h3>Iniciación a la Música</h3>
                    <p>Enfoque lúdico y sensorial para que los más pequeños descubran el lenguaje musical.</p>
                </div>

                <div className="materia-card">
                    <div className="materia-icon">🎷</div>
                    <h3>Saxofón y Clarinete</h3>
                    <p>Dominio del viento madera, embocadura, respiración diafragmática y sonoridad.</p>
                </div>
                </div>
            </div>
        </section>
    )
}