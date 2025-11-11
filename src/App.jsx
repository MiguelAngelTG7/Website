import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home'
import QuienesSomos from '@/pages/QuienesSomos'
import Transmisiones from '@/pages/Transmisiones'
import Eventos from '@/pages/Eventos'
import Devocionales from '@/pages/Devocionales'
import Ministerios from '@/pages/Ministerios'
import Aportes from '@/pages/Aportes'
import Recursos from '@/pages/Recursos'
import Peticiones from '@/pages/Peticiones'
import Contacto from '@/pages/Contacto'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="quienes-somos" element={<QuienesSomos />} />
          <Route path="transmisiones" element={<Transmisiones />} />
          <Route path="contacto" element={<Contacto />} />
          
          <Route path="eventos" element={<Eventos />} />
          
          <Route path="devocionales" element={<Devocionales />} />
          
          <Route path="ministerios" element={<Ministerios />} />
          
          <Route path="aportes" element={<Aportes />} />
          
          <Route path="recursos" element={<Recursos />} />
          
          <Route path="peticiones" element={<Peticiones />} />

          {/* 404 Page */}
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
              <div className="text-center">
                <div className="text-6xl mb-4">🏠</div>
                <h1 className="text-4xl font-bold text-primary-500 mb-4">Página no encontrada</h1>
                <p className="text-gray-600">La página que buscas no existe.</p>
              </div>
            </div>
          } />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
