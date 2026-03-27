import { use, useEffect, useState } from 'react'
import './App.css'

interface ListP {
    nombre: string;
    costeProveedor: number;
    precoiVenta: number;
}

const LP = [
    {nombre: 'Cerveza', costeProveedor: 0, precoiVenta: 0},
    {nombre: 'Refresco', costeProveedor: 0, precoiVenta: 0},
    {nombre: 'Bucanero', costeProveedor: 0, precoiVenta: 0},
    {nombre: 'Malta', costeProveedor: 0, precoiVenta: 0},
    {nombre: 'Pizza', costeProveedor: 0, precoiVenta: 0},
    {nombre: 'Manzana', costeProveedor: 0, precoiVenta: 0},
    {nombre: 'Pines', costeProveedor: 0, precoiVenta: 0},
    {nombre: 'Calabaza', costeProveedor: 0, precoiVenta: 0},
    {nombre: 'Hamburguesa', costeProveedor: 0, precoiVenta: 0},
    {nombre: 'Pollo', costeProveedor: 0, precoiVenta: 0},
]


function App(){
    
    const [listaProductos, setListaProducots] = useState<ListP[]>([])
    const [loading,setLoading] = useState<boolean>(true)
    const [inputp,setInputp] = useState<string>('')
    const [inputc,setInputc] = useState<string>('')
    const [inputv,setInputv] = useState<string>('')
   
    useEffect( () => {
        setTimeout(() => {
            setListaProducots(LP)
            setLoading(!loading)
        },5000)
    },[])

    
   const AddTarea = (props : ListP) => {
        setListaProducots([...listaProductos,props])
   }     
            
    
    
    
    
    if(loading) return(
        <div>Cargando...</div>
    )
    return(
        <div>
          <div>
            <input type="text" placeholder='introduzca producto' value={inputp} onChange={(e) => setInputp(e.target.value)} />
            <input type="text" placeholder='introduzca costo del proveedor' value={inputc} onChange={(e) => setInputc(e.target.value)} />
            <input type="text" placeholder='introduzca precio de venta' value={inputv} onChange={(e) => setInputv(e.target.value)} />
            <button onClick={AddTarea({inputp,inputc,inputv})}>Agregar Tarea</button>
          </div>

          <div>
            <ul>
                {listaProductos.map(mercancia => (
                    <li key={mercancia.nombre}>
                        {mercancia.nombre + ' '}
                        {mercancia.costeProveedor + ' '}
                        {mercancia.precoiVenta}
                    </li>
                ))}
            </ul>
          </div>
        </div>
    )
}


export default App