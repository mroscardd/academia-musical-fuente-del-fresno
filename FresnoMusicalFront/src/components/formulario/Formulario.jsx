import './formulario.css'
import { useState } from 'react'

const env = import.meta.env
const url =  `${env.VITE_URL}/form`


export function Formulario() {
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        message: ''
    })
    const [feedback, setFeedback] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(formData)
        })
        .then(async response => { 
            const data = await response.json()
            return {
            status: response.status,
            data: data
            }
        })
        .then(({ status,  data }) => {

            if (status === 400) {
                setFeedback("Datos de entrada no válidos")
            } else if (status === 500) {
                setFeedback("Ha habido un problema al enviar la solicitud")
            } else if (data.success) {
                setFeedback(data.message)
                setFormData({
                    fullName: '',
                    phone: '',
                    message: ''
                })
                console.log(feedback)
            } 

        })
        .catch(error => {
            console.error("Error de red o parseo:", error)
            setFeedback("Problema interno")
            setTimeout(() => {
                        setFeedback('')
                     }, 3000) 
        })


    }

    return (
        <section id="formulario" className="contacto-section">
            <div className="container">
                <div className="contacto-card">
                <div className="contacto-header">
                    <span className="badge">¿Hablamos?</span>
                    <h2>Escríbenos y te llamamos</h2>
                    <p>Déjanos tus datos y resolveremos todas tus dudas sobre clases, horarios y matrículas sin compromiso.</p>
                </div>

                <form className="contacto-form" id="contactForm" onSubmit={handleSubmit}>
                    <div className="form-group-line">
                        <div className="form-group">
                        <label htmlFor="nombre">Nombre completo</label>
                        <input 
                            type="text" 
                            id="nombre" 
                            name="nombre"
                            value={formData.fullName} 
                            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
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
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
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
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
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