import './legal.css'

export function CookiesPage() {
    return (
        <div class="legal-page">
        <main class="legal-container">
            <header class="legal-header">
                <span class="legal-badge">Cookies Técnicas</span>
                <h1>Política de <span>Cookies</span></h1>
                <p class="legal-updated">Última actualización: Noviembre de 2026</p>
            </header>

            <section class="legal-section">
                <h2>1. ¿Qué son las cookies?</h2>
                <p>
                    Una cookie es un pequeño archivo de texto que se almacena en tu navegador cuando visitas determinadas páginas web 
                    para permitir su funcionamiento técnico o recordar preferencias básicas de navegación.
                </p>
            </section>

            <section class="legal-section">
                <h2>2. Tipos de cookies utilizadas en esta web</h2>
                <p>
                    Este sitio web tiene carácter meramente informativo y <strong>no utiliza cookies publicitarias, de seguimiento ni de analítica de terceros</strong>.
                </p>
                <p>
                    Únicamente se emplean <strong>cookies técnicas estrictamente necesarias</strong> destinadas a garantizar la seguridad 
                    de la plataforma y gestionar el acceso privado exclusivo del administrador del sitio. De acuerdo con el artículo 22.2 
                    de la LSSI-CE, estas cookies técnicas están exentas de requerir consentimiento previo.
                </p>
            </section>

            <section class="legal-section">
                <h2>3. Cómo gestionar o desactivar las cookies</h2>
                <p>
                    Puedes restringir, bloquear o borrar las cookies almacenadas en tu dispositivo en cualquier momento a través de 
                    las opciones de configuración de tu navegador (Google Chrome, Mozilla Firefox, Safari o Microsoft Edge).
                </p>
            </section>
        </main>
    </div>
    )
}