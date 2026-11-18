import './legal.css'

export function PrivacidadPage() {
    return (
        <div class="legal-page">
            <div class="legal-container">
                <header class="legal-header">
                    <span class="legal-badge">RGPD / LOPDGDD</span>
                    <h1>Política de <span>Privacidad</span></h1>
                    <p class="legal-updated">Última actualización: Noviembre de 2026</p>
                </header>

                <section class="legal-section">
                    <h2>1. Responsable del Tratamiento</h2>
                    <ul>
                        <li><strong>Responsable:</strong> [Nombre del titular o empresa]</li>
                        <li><strong>NIF / CIF:</strong> [Tu NIF o CIF]</li>
                        <li><strong>Correo electrónico de contacto:</strong> [Tu email de contacto]</li>
                    </ul>
                </section>

                <section class="legal-section">
                    <h2>2. Datos Recabados y Finalidad</h2>
                    <p>
                        En esta página web no existe registro de usuarios ni se crean perfiles de visitantes. 
                        Los únicos datos personales que tratamos son los que nos facilitas de forma voluntaria a través del 
                        <strong>formulario de contacto</strong>: nombre, teléfono y asunto de la consulta.
                    </p>
                    <p>
                        La finalidad única y exclusiva de este tratamiento es ponernos en contacto contigo para resolver tus dudas 
                        o informarte sobre nuestras clases y horarios.
                    </p>
                </section>

                <section class="legal-section">
                    <h2>3. Conservación de los Datos</h2>
                    <p>
                        Los datos enviados a través del formulario se remiten directamente como mensaje de consulta al responsable 
                        de la escuela y <strong>no se almacenan en ninguna base de datos del servidor web</strong>. 
                        Se conservarán únicamente el tiempo imprescindible para gestionar y responder a tu solicitud.
                    </p>
                </section>

                <section class="legal-section">
                    <h2>4. Legitimación y Destinatarios</h2>
                    <p>
                        La base legal para el tratamiento es tu consentimiento expreso al marcar la casilla de aceptación antes de enviar el formulario. 
                        Tus datos no se cederán a terceros ni se utilizarán para envíos publicitarios.
                    </p>
                </section>

                <section class="legal-section">
                    <h2>5. Derechos del Usuario</h2>
                    <p>
                        Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión y oposición escribiendo 
                        un correo electrónico a <strong>[Tu email de contacto]</strong>.
                    </p>
                </section>
            </div>
        </div>
    )

}