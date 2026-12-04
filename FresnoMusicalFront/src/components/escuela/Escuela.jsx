import { useEffect, useRef } from 'react';
import './escuela.css';
import ejemplo1 from '../../assets/img-escuela/ejemplo1.jpg'
import ejemplo2 from '../../assets/img-escuela/ejemplo2.jpg'
import ejemplo3 from '../../assets/img-escuela/ejemplo3.jpg'


const SCHOOL_BLOCKS = [
  {
    id: 'iniciacion',
    step: '01',
    title: 'Iniciación desde los 4 años',
    description:
      'Los más pequeños descubren el ritmo, el oído y el movimiento a través del juego, la escucha activa y actividades participativas pensadas para despertar su curiosidad musical de forma natural y sin presiones.',
    image: ejemplo1,
    alt: 'Sesión de iniciación musical infantil en la escuela',
    reversed: false,
  },
  {
    id: 'instrumento-abrsm',
    step: '02',
    title: 'Instrumento a tu ritmo y ABRSM',
    description:
      'Trabajamos en horario de tarde con clases adaptadas a cada edad y nivel, tanto para quienes empiezan desde cero como para quienes desean preparar exámenes oficiales ABRSM con un itinerario claro y motivador.',
    image: ejemplo2,
    alt: 'Clase de instrumento y preparación ABRSM',
    reversed: true,
  },
  {
    id: 'combos',
    step: '03',
    title: 'Combos y música compartida',
    description:
      'La música cobra aún más sentido al compartirla. En los grupos combo los alumnos aprenden a escuchar, mantener el pulso común y construir repertorio juntos en un ambiente cercano y colaborativo.',
    image: ejemplo3,
    alt: 'Ensayo en grupo combo en la escuela',
    reversed: false,
  },
];

export function Escuela() {
  const rowRefs = useRef([]);
const contentRefs = useRef([]);

useEffect(() => {
  const rows = rowRefs.current.filter(Boolean);
  if (!rows.length) return;

  const revealRow = (el, index) => {
    el.classList.add('is-visible');
    contentRefs.current[index]?.classList.add('is-visible');
  };

  if (!('IntersectionObserver' in window)) {
    rows.forEach((row, index) => revealRow(row, index));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = rows.indexOf(entry.target);
          revealRow(entry.target, index);
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px',
    }
  );

  rows.forEach((row) => observer.observe(row));

  return () => observer.disconnect();
}, []);

  return (
    <section id="nuestra-escuela" className="school-rows-section">
      <div className="school-rows-container">
        <header className="school-rows-header">
          <h2>
            Nuestra <span>escuela</span>
          </h2>
          <p className="school-rows-intro">
            Una forma cercana, viva y progresiva de vivir la música en Fuente del Fresno,
            acompañando a cada alumno desde sus primeros pasos hasta la práctica en grupo.
          </p>
        </header>

        <div className="school-rows-list">
          {SCHOOL_BLOCKS.map((block, index) => (
            
            <article
              key={block.id}
              ref={(el) => {
                rowRefs.current[index] = el;
              }}
              className={`school-row ${block.reversed ? 'school-row--reversed' : ''}`}
            >
              <div className="school-row-media">
                <img src={block.image} alt={block.alt} loading="lazy" />
              </div>

              {index % 2 == 0
              ?<div 
                ref={(el) => {
                    contentRefs.current[index] = el;
                }}
                className="school-row-content"
              >
                
                <h3>{block.title}</h3>
                <p >{block.description}</p>
              </div>
              :
              <div 
                ref={(el) => {
                    contentRefs.current[index] = el;
                }}
                className="school-row-content reverse"
              >
                <h3>{block.title}</h3>
                <p >{block.description}</p>
              </div>
              }
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}