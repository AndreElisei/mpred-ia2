import { useState, useEffect } from 'react';
import FeedbackAlert from '../components/FeedbackAlert';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulando tempo de resposta do servidor
    setTimeout(() => setLoading(false), 800);
  }, []);

  return (
    <div>
      <h1>Visão Geral da Planta</h1>
      <p>Bem-vindo ao MPred-IA. Acompanhe a saúde dos seus ativos em tempo real.</p>
      
      {loading ? (
        <p>⏳ Sincronizando indicadores de Manutenção 4.0...</p>
      ) : (
        <FeedbackAlert message="✅ Sistema operando normalmente. Rede de sensores online." type="success" />
      )}
    </div>
  );
}