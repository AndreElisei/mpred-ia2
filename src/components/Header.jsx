import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();

  return (
    <header style={{ padding: '15px 30px', background: '#1e293b', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
      <h2 style={{ margin: 0 }}>⚙️ MPred-IA</h2>
      <nav style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: location.pathname === '/' ? '#38bdf8' : 'white', textDecoration: 'none', fontWeight: 'bold' }}>Dashboard</Link>
        <Link to="/equipamentos" style={{ color: location.pathname.includes('/equipamentos') ? '#38bdf8' : 'white', textDecoration: 'none', fontWeight: 'bold' }}>Ativos</Link>
      </nav>
    </header>
  );
}