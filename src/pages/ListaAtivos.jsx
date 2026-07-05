import { useState, useEffect } from 'react';
import AssetCard from '../components/AssetCard';
import FeedbackAlert from '../components/FeedbackAlert';
import dbData from '../data/db.json'; // Importando o JSON simulando a API

export default function ListaAtivos() {
  const [ativos, setAtivos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulando requisição (fetch)
    setTimeout(() => {
      setAtivos(dbData.equipamentos);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div>
      <h2>Equipamentos Monitorados</h2>
      <p>Gerenciamento preditivo de máquinas rotativas e estáticas.</p>

      {loading && <p>⏳ Carregando base de dados dos ativos...</p>}
      
      {!loading && ativos.length === 0 && (
        <FeedbackAlert message="⚠️ Nenhum equipamento cadastrado na base." type="error" />
      )}

      {!loading && ativos.map(ativo => (
        <AssetCard key={ativo.id} asset={ativo} />
      ))}
    </div>
  );
}