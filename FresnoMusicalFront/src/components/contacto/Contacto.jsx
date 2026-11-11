import './contacto.css'

export function Contacto() {
    return (
        <section id="contacto" className="ubicacion-section">
            <div className="container">
                <div className="ubicacion-grid">
                
                <div className="ubicacion-info">
                    <span className="badge">Visítanos</span>
                    <h2>Contacto</h2>
                    <p className="ubicacion-desc">
                    Encuéntranos en un entorno tranquilo y rodeado de naturaleza en Fuente del Fresno, el lugar ideal para concentrarte y disfrutar de la música.
                    </p>

                    <div className="contact-details">
                    <div className="contact-item">
                        <div className="contact-icon">📍</div>
                        <div>
                        <strong>Dirección</strong>
                        <p>Av. de la Tribuna, 1, Loc A, 28708 Fuente del Fresno, Madrid</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <div className="contact-icon">📞</div>
                        <div>
                        <strong>Teléfono / WhatsApp</strong>
                        <p><a href="tel:+34600000000">+34 676 679 425</a></p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <div className="contact-icon">✉️</div>
                        <div>
                        <strong>Correo Electrónico</strong>
                        <p><a href="mailto:info@escuelademusicafuentedelfresno.com">info@escuelademusicafuentedelfresno.com</a></p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <div className="contact-icon">⏰</div>
                        <div>
                        <strong>Horario de Aulas</strong>
                        <p>Lunes a Viernes: 16:00 - 21:00</p>
                        </div>
                    </div>
                    </div>

                </div>


                <div className="map-wrapper">
                    <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3030.803378546197!2d-3.5942814!3d40.5928917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd43d2bbbd0c9b19%3A0x2489e5ccee867599!2sEscuela%20de%20m%C3%BAsica%20Fuente%20del%20Fresno!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses" 
                    width="100%" 
                    height="100%" 
                    
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="no-referrer-when-downgrade"
                    title="Ubicación Escuela de música Fuente del Fresno">
                    </iframe>
                </div>

                </div>
            </div>
        </section>
    )
}