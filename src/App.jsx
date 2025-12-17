import { Ayuda } from '../components/Ayuda';
import { Empleados } from '../components/Empleados';
import { Inventario } from '../components/Inventario';
import { Ventas } from '../components/Ventas';
import './App.css'
import { Link, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
    <nav className='menu'>
      <Link to='/'>Inventario</Link>
      <Link to='/ventas'>Ventas</Link>
      <Link to='/ayuda'>Ayuda</Link>
      <Link to='/empleados'>Empleados</Link>
    </nav>
    <Routes>
      <Route path='/' element={<Inventario/>}/>
      <Route path='/ventas' element={<Ventas/>}/>
      <Route path='/ayuda' element={<Ayuda/>}/>
      <Route path='/empleados' element={<Empleados/>}/>
    </Routes>
    </>
  )
}

export default App
