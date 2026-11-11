import './formulario.css'

export function Formulario() {
    return (
        <section id="formulario" className="contacto-section">
            <div className="container">
                <div className="contacto-card">
                <div className="contacto-header">
                    <span className="badge">¿Hablamos?</span>
                    <h2>Escríbenos y te llamamos</h2>
                    <p>Déjanos tus datos y resolveremos todas tus dudas sobre clases, horarios y matrículas sin compromiso.</p>
                </div>

                <form className="contacto-form" id="contactForm">
                    <div className="form-group-line">
                        <div className="form-group">
                        <label htmlFor="nombre">Nombre completo</label>
                        <input 
                            type="text" 
                            id="nombre" 
                            name="nombre" 
                            placeholder="Ej. Ana García" 
                            required 
                        />
                        </div>

                        <div className="form-group">
                        <label htmlFor="asunto">Teléfono</label>
                        <input 
                            type="text" 
                            id="asunto" 
                            name="asunto" 
                            placeholder="Ej. 600 000 000" 
                            required 
                        />
                        </div>
                    </div>
                    <div className="form-group">
                    <label htmlFor="asunto">Asunto o consulta</label>
                    <input 
                        type="text" 
                        id="asunto" 
                        name="asunto" 
                        placeholder="Ej. Información sobre clases de piano para niños" 
                        required 
                    />
                    </div>

                    <button type="submit" className="btn btn-primary btn-submit">
                    <span>Enviar mensaje</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                    </button>
                </form>
                </div>
            </div>
        </section>
    )
}