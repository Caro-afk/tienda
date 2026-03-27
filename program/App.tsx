import { useState } from 'react'
import './App.css'
import type React from 'react';


interface Tarjeta {
    name: string;
    precio: number;
    talla: string;
    colores: string[];
    cntd: number;
}

const TarjetaExpandible : React.FC<Tarjeta> = ({ name,precio,talla,colores,cntd} : Tarjeta) => {
    const [expandida, setExpandida] = useState(false)

    const toggle = () => {
        setExpandida(!expandida)
    }

    const estilos = {
        contenedor: {
            border: 'px solid #ddd',
            bordeRadius: '8px',
            margin: '10px',
            padding: '15px',
            backgroundColor: 'white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            maxWidth: '400px'
        },
        cabecera: {
            display: 'flex',
            justifyContent: 'space-betwen',
            alignItems: 'center',
            cursor: 'pointer',
            userSelect: 'none' as const
        },
        titulo: {
            margin: '0 0 5px 0',
            fontSize: '18px',
            color: '#333'
        },
        resumen: {
            margin: '0',
            color: '#666',
            fontSize: '14px'
        },
        icono: {
            fontSize: '20px',
            transition: 'transform 0.3s',
            transform: expandida? 'rotate(180deg)' : 'none' as const,
            display: 'inline-block' as const
        },
        contenidoExtra: {
            marginTop: '15px',
            padding: '15px',
            backgroundColor: '#f5f5f5',
            borderRadius: '4px',
            borderTop: '1px solid #eee'
        }
    };

    return(
        <div style={estilos.contenedor} >
            <div 
            onClick={toggle}
            role='button'
            tabIndex={0}
            aria-expanded={expandida}
            onKeyPress={(e) => {
                if(e.key === 'Enter' || e.key === ' '){
                    setExpandida(!expandida)
                }
            }}>
            

            <div>
              <h3 style={estilos.titulo}>{name}</h3>
              <p style={estilos.resumen}> Tarjeta </p>
            </div>

            <span style={estilos.icono}> ^ </span>


            <div>
                {expandida && (
                    <div style={estilos.contenidoExtra}>
                        <p>Precio: {precio} </p>
                        <p> Talla: {talla} </p>
                        <p> Colores diponibles: {colores.map(color => color)} </p>
                        <p> Cantidad: {cntd} </p>
                    </div>
                )}
            </div>
            
            </div>
        </div>
    )
}



function App(){
    
    
    return(
        <div>
           <TarjetaExpandible name='Blusa de Girazol' precio={21} talla='XL'colores={['rojo','azul']} cntd={6}></TarjetaExpandible>
        </div>
    )
}


export default App