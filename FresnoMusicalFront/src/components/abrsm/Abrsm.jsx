import './abrsm.css'

export function Abrsm() {
    return (
        <section id ="abrsm" className="abrsm-banner">
            <div className="container abrsm-flex">
                <div className="abrsm-text">
                    <span className="badge">Titulaciones Oficiales</span>
                    <h2>Centro Preparador Exámenes ABRSM</h2>
                    <p>Preparamos a nuestros alumnos para obtener las prestigiosas titulaciones de la <em>Associated Board of the Royal Schools of Music</em>, reconocidas a nivel internacional.</p>
                    </div>
                    <div className="abrsm-action">
                    <a href="https://www.abrsm.org/en-es" className="btn btn-outline" target="_blank" 
                    rel="noopener noreferrer">Más información</a>
                </div>
            </div>
        </section>
    )
}