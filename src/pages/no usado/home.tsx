import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

function Home() {
  const { 
    items, 
    agregarAlCarrito, 
    eliminarDelCarrito,
    aumentarCantidad,
    disminuirCantidad,
    vaciarCarrito,
    total, 
    cantidadTotal 
  } = useContext(CartContext)!

  return (
    <div>
      <h1>Bienvenido a mi Tienda</h1>
      
      {/* Resumen del carrito */}
      <div style={{ 
        border: '2px solid #333', 
        padding: '15px', 
        marginBottom: '20px',
        borderRadius: '8px'
      }}>
        <h3>🛒 Carrito ({cantidadTotal} productos)</h3>
        {items.length === 0 ? (
          <p>Carrito vacío</p>
        ) : (
          <>
            <ul style={{ paddingLeft: '20px' }}>
              {items.map(item => (
                <li key={item.id} style={{ marginBottom: '10px' }}>
                  <strong>{item.nombre}</strong> - ${item.precio} x {item.cantidad} = ${item.precio * item.cantidad}
                  <button onClick={() => aumentarCantidad(item.id)} style={{ marginLeft: '10px' }}>+</button>
                  <button onClick={() => disminuirCantidad(item.id)}>-</button>
                  <button onClick={() => eliminarDelCarrito(item.id)}>🗑️</button>
                </li>
              ))}
            </ul>
            <hr />
            <p><strong>Total: ${total}</strong></p>
            <button onClick={vaciarCarrito}>Vaciar Carrito</button>
          </>
        )}
      </div>

      {/* Productos disponibles */}
      <h2>Productos</h2>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={() => agregarAlCarrito({ id: 1, nombre: 'Camisa', precio: 25 })}>
          Camisa ($25)
        </button>
        <button onClick={() => agregarAlCarrito({ id: 2, nombre: 'Pantalón', precio: 40 })}>
          Pantalón ($40)
        </button>
        <button onClick={() => agregarAlCarrito({ id: 3, nombre: 'Zapatos', precio: 60 })}>
          Zapatos ($60)
        </button>
      </div>
    </div>
  )
}

export default Home