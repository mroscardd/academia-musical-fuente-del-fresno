import './hero.css'
import heroVideo from '../../src/assets/heroBackGround/video.mp4';

export function Hero() {
    return (
        <section className="hero-section">

            <div className="hero-media-container">
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    preload="auto"
                    className="hero-video-bg"
                >
                    <source src={heroVideo} type="video/mp4" />
                </video>
            </div>

            
            <div className="hero-overlay"></div>
            <div className="hero-overlay-2"></div>

            <div className="hero-container">
                

                <div className="hero-left">
                    <span className="hero-tag">Escuela de Música Fuente del Fresno</span>
                    <h1>Despierta tu talento musical</h1>
                    <p>
                        Formación cercana y profesional adaptada a cada etapa. Disfruta de un enfoque lúdico 
                        y dinámico donde aprender se convierte en una experiencia única desde el primer día.
                    </p>

                </div>

      
                <div className="hero-right">
                    <div className="hero-card" style={{ animationDelay: '0.4s' }}>
                        <h3>Iniciación desde los 4 años</h3>
                        <p>Desarrollo auditivo y rítmico temprano a través del juego.</p>
                    </div>

                    <div className="hero-card" style={{ animationDelay: '0.8s' }}>
                        <h3>Todas las edades y niveles</h3>
                        <p>Clases instrumentales personalizadas para niños, jóvenes y adultos.</p>
                    </div>

                    <div className="hero-card" style={{ animationDelay: '1.2s' }}>
                        <h3>Grupos de Combo</h3>
                        <p>Toca en banda y disfruta tocando en grupo.</p>
                    </div>
                </div>

            </div>
        </section>
    );
}
