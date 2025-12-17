import { useState } from "react"

export const Inventario = () => {
    const [codigo, setCodigo] = useState('');
    const [nombre, setNombre] = useState('');
    const [unidad, setUnidad] = useState('');
    const [gramos, setGramos] = useState('');
    const [precio, setPrecio] = useState('');
    return(
        <>
        <h1>Inventario</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-start' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ width: '60px' }}>Codigo:</span>
            <input
            value={codigo}
            onChange={setCodigo}
            />
            <button>
                Buscar
            </button>
        </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ width: '60px' }}>Nombre:</span>
            <input
            value={nombre}
            onChange={setNombre}
            />
        </label>
  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <span style={{ width: '60px' }}>Unidad:</span>
            <input
            value={unidad}
            onChange={setUnidad}
            />
        </label>
  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <span style={{ width: '60px' }}>Gramos:</span>
            <input
            value={gramos}
            onChange={setGramos}
            />
        </label>
  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <span style={{ width: '60px' }}>Precio:</span>
            <input
            value={precio}
            onChange={setPrecio}
            />
        </label>
        </div>
        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button>
                Agregar
            </button>
            <button>
                Modificar
            </button>
            <button>
                Eliminar
            </button>
        </div>
        </>
    )
}