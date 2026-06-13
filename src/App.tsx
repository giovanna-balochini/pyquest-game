import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import MapaPage from './pages/MapaPage'
import MissaoPage from './pages/MissaoPage'
import MinijogoMemoriaPage from './pages/MinijogoMemoriaPage'
import MinijogoQuebraCabecaPage from './pages/MinijogoQuebraCabecaPage'
import MinijogoCompleteLinhaPage from './pages/MinijogoCompleteLinhaPage'
import MinijogoOrdemPage from './pages/MinijogoOrdemPage'
import MinijogoCacaErroPage from './pages/MinijogoCacaErroPage'
import RecompensasPage from './pages/RecompensasPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mapa" element={<MapaPage />} />
        <Route path="/missao" element={<MissaoPage />} />
        <Route path="/minijogos/memoria" element={<MinijogoMemoriaPage />} />
        <Route path="/minijogos/quebra-cabeca" element={<MinijogoQuebraCabecaPage />} />
        <Route path="/minijogos/complete-a-linha" element={<MinijogoCompleteLinhaPage />} />
        <Route path="/minijogos/ordem" element={<MinijogoOrdemPage />} />
        <Route path="/minijogos/caca-erro" element={<MinijogoCacaErroPage />} />
        <Route path="/recompensas" element={<RecompensasPage />} />
      </Routes>
    </BrowserRouter>
  )
}
export default App
