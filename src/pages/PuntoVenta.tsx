import { useState } from 'react'

interface Producto {
  id: number
  nombre: string
  precio: number
}

const productosMock: Producto[] = [
  { id: 1, nombre: 'Arroz', precio: 25 },
  { id: 2, nombre: 'Parranda', precio: 50 },
  { id: 3, nombre: 'Mantequilla', precio: 25 },
  { id: 4, nombre: 'Calabaza', precio: 25 },
  { id: 5, nombre: 'Calabaza', precio: 25 },
  { id: 6, nombre: 'Calabaza', precio: 25 },
  { id: 8, nombre: 'Calabaza', precio: 25 },
  { id: 9, nombre: 'Calabaza', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
  { id: 10, nombre: 'Puré', precio: 25 },
]

function PuntoVenta() {
  const [carrito, setCarrito] = useState<{ producto: Producto; cantidad: number }[]>([])
  const [usdRecibido, setUsdRecibido] = useState('')
  const [cupRecibido, setCupRecibido] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  const total = carrito.reduce((sum, item) => sum + item.producto.precio * item.cantidad, 0)

  const agregarAlCarrito = (producto: Producto) => {
    setCarrito(prev => {
      const existe = prev.find(item => item.producto.id === producto.id)
      if (existe) {
        return prev.map(item =>
          item.producto.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }
      return [...prev, { producto, cantidad: 1 }]
    })
  }

  const eliminarDelCarrito = (id: number) => {
    setCarrito(prev => prev.filter(item => item.producto.id !== id))
  }

  const vaciarCarrito = () => {
    setCarrito([])
  }

  const actualizarCantidad = (id: number, nuevaCantidad: number) => {
    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(id)
      return
    }
    setCarrito(prev =>
      prev.map(item =>
        item.producto.id === id ? { ...item, cantidad: nuevaCantidad } : item
      )
    )
  }

  const totalRecibido = (Number(usdRecibido) || 0) + (Number(cupRecibido) || 0)
  const vuelto = totalRecibido - total

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className='container'>
        {/* Productos */}
        <div className="productos-scroll">
          <div className="grid-productos">
            {productosMock.map(prod => (
              <button
                key={prod.id}
                onClick={() => agregarAlCarrito(prod)}
                className="btn-producto"
              >
                <div>{prod.nombre}</div>
                <div>${prod.precio}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Carrito */}
        <div className="card">
          {carrito.length === 0 ? (
            <p className="text-secondary">Carrito vacío</p>
          ) : (
            <>
              {carrito.map(item => (
                <div key={item.producto.id} className="flex-between mb-2">
                  <span>{item.producto.nombre}</span>
                  <div className="flex-center gap-2">
                    <input
                      type="number"
                      value={item.cantidad}
                      onChange={(e) => actualizarCantidad(item.producto.id, Number(e.target.value))}
                      className="input-number"
                    />
                    <span>= ${item.producto.precio * item.cantidad}</span>
                    <button
                      onClick={() => eliminarDelCarrito(item.producto.id)}
                      className="btn-icon btn-icon-danger"
                    >
                      
                    </button>
                  </div>
                </div>
              ))}
              <div className="text-right mt-4">
                <strong>Total: ${total}</strong>
              </div>
            </>
          )}
        </div>

        {/* Pago */}
        <div className="card">
          
          <div className="grid-productos mb-4">
            <div>
              <label className="text-secondary mb-2 block">USD recibido</label>
              <input
                type="number"
                value={usdRecibido}
                onChange={(e) => setUsdRecibido(e.target.value)}
                placeholder="0"
                className="input-money"
              />
            </div>
            <div>
              <label className="text-secondary mb-2 block">CUP recibido</label>
              <input
                type="number"
                value={cupRecibido}
                onChange={(e) => setCupRecibido(e.target.value)}
                placeholder="0"
                className="input-money"
              />
            </div>
            <div className="badge-vuelto">
               ${vuelto >= 0 ? vuelto : 0}
            </div>
          </div>


          <button
            disabled={total === 0 || vuelto < 0}
            className="btn-confirmar"
            onClick={() => vaciarCarrito()}
          >
            CONFIRMAR VENTA
          </button>
        </div>

        {/* Botón modo oscuro */}
        <button onClick={toggleDarkMode} className="btn-darkmode">
          {darkMode ? '' : ''}
        </button>
      </div>
    </div>
  )
}

export default PuntoVenta