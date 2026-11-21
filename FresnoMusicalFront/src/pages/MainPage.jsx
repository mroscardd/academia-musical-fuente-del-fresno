import { Hero } from "../components/hero/Hero.jsx"
import { Escuela } from '../components/escuela/Escuela.jsx'
import { Materias } from "../components/materias/Materias.jsx"
import { Abrsm } from "../components/abrsm/Abrsm.jsx"
import { Profesores } from "../components/profesores/Profesores.jsx"
import { Contacto } from "../components/contacto/Contacto.jsx"
import { Formulario } from "../components/formulario/Formulario.jsx"



export function MainPage() {
    return (
        <>
        <Hero />
        <Escuela />
        <Materias />
        <Abrsm />
        <Profesores />
        <Contacto />
        <Formulario />
        </>
    )
}