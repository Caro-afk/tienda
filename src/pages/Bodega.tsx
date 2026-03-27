import { useState } from "react"
import { useTareas } from "../hooks/useTareas"

function Bodega() {
    const [nuevoProducto, setNuevoProducto] = useState<string>('')
    const [costeP,setCosteP] = useState<string | number>('')
    const [precioV,setPrecioV] = useState<string | number>('')
    const [stock,setStock] = useState<string | number>('')
    const { error,productos,loading,agregarProductos,eliminarProducto} = useTareas()


    if (loading) return    
        <p className="loading">
            {'Cargando...'.split('').map((letra,i) => (
                <span key={i}>{letra}</span>
            ))}
        </p>
    if (error) return <p>Error: {error}</p>

    return(
        <div>
            <form className="container">
                <input type="texto" className="input-money" value={nuevoProducto} onChange={(e) => {
                    const val = e.target.value
                    if(val.trim() === '') setNuevoProducto('')
                    else setNuevoProducto(e.target.value)}
                }
                 placeholder="Producto"/>
                <input type="number" className="input-money" value={costeP} onChange={(e) => {
                    const val = e.target.value
                    if(val === "") setCosteP('')
                    else setCosteP(Number(val))

                }} 
                placeholder="coste de producto" />
                <input type="number" className="input-money" value={precioV} onChange={(e) => {
                      const val = e.target.value
                      if(val === "") setPrecioV('')
                      else setPrecioV(Number(val))
                }} placeholder="precio de venta" />
                <input type="number" className="input-money" value={stock} onChange={(e) => {
                      const val = e.target.value
                      if(val === "") setStock('')
                      else setStock(Number(val))
                }} placeholder="Stock" />
                <button 
                    type="submit"
                    className="btn-confirmar"
                    disabled={costeP === '' || precioV === '' || nuevoProducto === '' || stock === ''}  
                    onClick={() => agregarProductos(nuevoProducto,costeP,precioV,stock)}> 
                    Añadir Producto
                </button>
            </form>
            
            <div className="productos-mobile">
                {productos.map(t => (
                    <div key={t.id} className="product-card">
                    <div className="product-name">{t.nombre}</div>
                    <div className="product-details">
                        <div className="detail">
                        <span className="label">Coste del Proveedor:</span>
                        <span className="value">${t.costeProveedor}</span>
                        </div>
                        <div className="detail">
                        <span className="label">Precio de Venta:</span>
                        <span className="value">${t.precioVenta}</span>
                        </div>
                        <div className="detail">
                        <span className="label">Stock_actual:</span>
                        <span className="value">${t.stock_actual}</span>
                        </div>
                    </div>
                    <button onClick={() => eliminarProducto(t.id)}>Eliminar</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Bodega