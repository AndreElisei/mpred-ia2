import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import dbData from '../data/db.json';
import CustomButton from '../components/CustomButton';
import FeedbackAlert from '../components/FeedbackAlert';

export default function DetalhesAtivo() {
  const { id } = useParams(); // Pega o ID da URL
  const navigate = useNavigate();
  const [ativo, setAtivo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      // Busca no JSON o equipamento com o ID correspondente
      const encontrado = dbData.equipamentos.find(eq => eq.id === parseInt(id));
      setAtivo(encontrado);
      setLoading(false);
    }, 800);
  }, [id]);

  if (loading) return <p>⏳ Carregando telemetria do ativo...</p>;
  if (!ativo) return <FeedbackAlert message="❌ Erro 404: Equipamento não localizado." type="error" />;

  return (
    <div>
      <h2>Ficha Técnica: {ativo.nome}</h2>
      <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
        <p><strong>Código TAG:</strong> {ativo.tag}</p>
        <p><strong>Status Operacional:</strong> <span style={{ color: ativo.status === 'Operando' ? 'green' : 'red' }}>{ativo.status}</span></p>
        <p><strong>Temperatura de Mancal:</strong> {ativo.temperatura}</p>
      </div>
      <br/>
      <CustomButton onClick={() => navigate(-1)} variant="secondary" title="Voltar à lista">
        ⬅ Voltar
      </CustomButton>
    </div>
  );
}