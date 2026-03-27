import { useEffect, useState } from 'react'
//import {tareasAPI} from '../services/api'

interface Prdct {
    id: number
    nombre: string
    costeProveedor: number | string
    precioVenta: number | string
    stock_actual: number | string
}


/*const Mock: Prdct[] = [
    {id: 1, nombre: "Arroz", costeProveedor: 25, precioVenta: 50},
    {id: 1, nombre: "Parranda", costeProveedor: 25, precioVenta: 50},
    {id: 1, nombre: "Mantequilla", costeProveedor: 25, precioVenta: 50},
    {id: 1, nombre: "Calabaza", costeProveedor: 25, precioVenta: 50},
    {id: 1, nombre: "Pure", costeProveedor: 25, precioVenta: 50},
]
*/
const STORAGE_KEY = 'mis tareas'


export const useTareas = () => {
    const[error, setError] = useState<string | null>(null)
    const[loading,setLoading] = useState<boolean>(true)
    const[productos,setProductos] = useState<Prdct[]>([])

    const guardarEnLocalStorage = (nuevastareas: Prdct[]) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevastareas))
    }
   
    



    const agregarProductos = async (nombre : string, costeProveedor: number | string, precioVenta: number | string, stock: number | string) => {
        //preventdefault
        try {
           /* const res = await tareasAPI.crear(nombre )
            if(!res.ok) throw new Error('Error al agregar')
            const nueva = await res.json()
            setProductos([nueva,...productos])*/
            const nuevaTarea = {
                id: Date.now(),
                nombre: nombre,
                costeProveedor: costeProveedor,
                precioVenta: precioVenta,
                stock_actual: stock
            }

            const nuevas_tareas = [nuevaTarea,...productos]
            setProductos(nuevas_tareas)
            guardarEnLocalStorage(nuevas_tareas)
            return true
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Error desconocido")
            return false
        }
    }



    
    
    const eliminarProducto = async (id: number) => {
        try {
            /*  const res = await tareasAPI.eliminar(id)
            if(!res.ok) throw new Error("Error al eliminar")
            setProductos(productos.filter( p => p.id !== id))*/
            

            //camnio de mosck a productos
            const nuevas_tareas = productos.filter(t => t.id !== id)
            setProductos(nuevas_tareas)
            guardarEnLocalStorage(nuevas_tareas)
            return true
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Error desconocido")
            return false
        }
    }
    

    useEffect(() => {

        const cargarProductos = async () => {
            setLoading(true)
            try {
                /*const res = await tareasAPI.obtenerTodas()
                if (!res.ok) throw new Error('Ha habido un error al cargar los productos')
                const dates = await res.json()*/
               
               
               /* await new Promise(resolve => setTimeout(resolve,800))
                setProductos(Mock)*/
    
                const guardadas = localStorage.getItem(STORAGE_KEY)
    
                if(guardadas) {
                    const tareasGuardadas =JSON.parse(guardadas)
                    setProductos(tareasGuardadas)
                }
              /*  else {
                    setProductos(Mock)
                    guardarEnLocalStorage(Mock)
                }*/
            }
            catch(err) {
                setError(err instanceof Error ? err.message : 'Error desconocido')
            }
            finally {
                setLoading(false)
            }
        }
        
        cargarProductos()
    },[])


    return{
        error,productos,loading,agregarProductos,eliminarProducto
    }
}