import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importação dos nossos componentes e páginas (vamos criá-los no próximo passo)
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import ListaAtivos from './pages/ListaAtivos';
import DetalhesAtivo from './pages/DetalhesAtivo';
import Pagina404 from './pages/Pagina404';

function App() {
  return (
    <BrowserRouter>
      {/* O Header fica fora do <Routes> para aparecer em todas as páginas */}
      <Header />
      
      <main style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/equipamentos" element={<ListaAtivos />} />
          <Route path="/equipamentos/:id" element={<DetalhesAtivo />} />
          <Route path="*" element={<Pagina404 />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;