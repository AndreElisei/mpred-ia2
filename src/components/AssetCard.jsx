import { useNavigate } from 'react-router-dom';
import CustomButton from './CustomButton';

export default function AssetCard({ asset }) {
  const navigate = useNavigate();

  return (
    <div style={{ border: '1px solid #e2e8f0', padding: '20px', borderRadius: '8px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
      <div>
        <h3 style={{ margin: '0 0 5px 0' }}>{asset.nome}</h3>
        <p style={{ margin: 0, color: '#64748b' }}><strong>TAG:</strong> {asset.tag} | <strong>Status:</strong> {asset.status}</p>
      </div>
      <CustomButton 
        onClick={() => navigate(`/equipamentos/${asset.id}`)} 
        title={`Ver indicadores preditivos de ${asset.nome}`}
      >
        Ver Detalhes
      </CustomButton>
    </div>
  );
}