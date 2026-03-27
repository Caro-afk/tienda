import { createContext, useState, useEffect, type ReactNode } from 'react'

interface CartItem {
  id: number
  nombre: string
  precio: number
  cantidad: number
}

interface CartContextType {
  items: CartItem[]
  agregarAlCarrito: (producto: Omit<CartItem, 'cantidad'>) => void
  eliminarDelCarrito: (id: number) => void
  aumentarCantidad: (id: number) => void
  disminuirCantidad: (id: number) => void
  vaciarCarrito: () => void
  total: number
  cantidadTotal: number
}

const STORAGE_KEY = 'mi_carrito'

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext<CartContextType | undefined>(undefined)

// eslint-disable-next-line react-refresh/only-export-components
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    const guardado = localStorage.getItem(STORAGE_KEY)
    if (guardado) {
      try {
        return JSON.parse(guardado)
      } catch {
        return []
      }
    }
    return []
  })

  // Guardar en localStorage cuando items cambie
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const agregarAlCarrito = (producto: Omit<CartItem, 'cantidad'>) => {
    setItems(prev => {
      const existe = prev.find(item => item.id === producto.id)
      if (existe) {
        return prev.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }
      return [...prev, { ...producto, cantidad: 1 }]
    })
  }

  const eliminarDelCarrito = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  const aumentarCantidad = (id: number) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
      )
    )
  }

  const disminuirCantidad = (id: number) => {
    setItems(prev => {
      const item = prev.find(i => i.id === id)
      if (item && item.cantidad === 1) {
        return prev.filter(i => i.id !== id)
      }
      return prev.map(item =>
        item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item
      )
    })
  }

  const vaciarCarrito = () => {
    setItems([])
  }

  const total = items.reduce((sum, item) => sum + item.precio * item.cantidad, 0)
  const cantidadTotal = items.reduce((sum, item) => sum + item.cantidad, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        agregarAlCarrito,
        eliminarDelCarrito,
        aumentarCantidad,
        disminuirCantidad,
        vaciarCarrito,
        total,
        cantidadTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}