import Bodega from './pages/Bodega'
import './App.css'
import { Route, Routes, Link} from 'react-router-dom'
import PuntoVenta from './pages/PuntoVenta'

function App(){
    return(
            <div>
                <nav className = 'navbar'>
                    <div className='navbar-container'>
                        <div className='navbar-links'>
                            <Link to="/Bodega" className='navbar-link'>Bodega </Link>
                            <Link to="/PuntoVenta" className='navbar-link' >PuntoVentas </Link>
                        </div>
                    </div>
                </nav>

                <div style={{padding: '20px'}}>
                    <Routes>
                        <Route path='/Bodega' element={<Bodega />}/>
                        <Route path='/puntoVenta' element={<PuntoVenta />}/>
                    </Routes>
                </div>
            </div>
    )
}


export default App