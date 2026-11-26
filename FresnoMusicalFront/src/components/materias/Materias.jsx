import './materias.css';
import pianoImg from '../../assets/img-materias/piano.jpg'
import guitarraImg from '../../assets/img-materias/guitarra.jpg'
import bateriaImg from '../../assets/img-materias/bateria.jpg'
import cantoImg from '../../assets/img-materias/canto.jpg'
import iniciacionImg from '../../assets/img-materias/iniciacion.jpg'
import saxofonImg from '../../assets/img-materias/saxofon.jpg'

const MATERIAS = [
  {
    id: 'piano',
    title: 'Piano',
    description: 'Técnica clásica y moderna, lectura musical y repertorio adaptado a todos los niveles y gustos musicales.',
    image: pianoImg,
    alt: 'Teclas de piano en el aula',
  },
  {
    id: 'guitarra',
    title: 'Guitarra',
    description: 'Acústica, eléctrica y clásica. Aprende acordes, improvisación y tus temas favoritos.',
    image: guitarraImg,
    alt: 'Guitarra en clase de música',
  },
  {
    id: 'bateria-cajon',
    title: 'Batería y Cajón',
    description: 'Desarrolla el sentido rítmico, la coordinación y la técnica instrumental desde cero.',
    image: bateriaImg,
    alt: 'Batería y percusión',
  },
  {
    id: 'canto',
    title: 'Canto',
    description: 'Control de la respiración, colocación de la voz, afinación y expresión escénica.',
    image: cantoImg,
    alt: 'Micrófono y espacio de técnica vocal',
  },
  {
    id: 'iniciacion',
    title: 'Iniciación a la Música',
    description: 'Enfoque lúdico y sensorial para que los más pequeños descubran el lenguaje musical.',
    image: iniciacionImg,
    alt: 'Iniciación musical infantil',
  },
  {
    id: 'viento-madera',
    title: 'Saxofón y Clarinete',
    description: 'Dominio del viento madera, embocadura, respiración diafragmática y sonoridad.',
    image: saxofonImg,
    alt: 'Instrumentos de viento madera',
  },
];

export function Materias() {
  return (
    <section id="materias" className="materias-section">
      <div className="container">
        <div className="section-title">
          <h2>Nuestras <span>Materias</span></h2>
          <p>Encuentra el instrumento o disciplina que mejor se adapte a tu ritmo</p>
        </div>

        <div className="materias-grid">
          {MATERIAS.map((materia) => (
            <article key={materia.id} className="materia-card">
              <img
                src={materia.image}
                alt={materia.alt}
                className="materia-bg-img"
                loading="lazy"
              />
              <div className="materia-backdrop" />

              <div className="materia-content">
                <h3>{materia.title}</h3>
                <p>{materia.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}