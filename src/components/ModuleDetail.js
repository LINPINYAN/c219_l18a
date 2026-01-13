// src/components/ModuleDetail.jsx
import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { diplomas } from '../data';
import { toggleFavourite, isFavourite } from '../lib/favourites';

export default function ModuleDetail() {
  const { diplomaId, moduleId } = useParams();
  const diploma = diplomas.find((d) => d.id === diplomaId);
  const module = diploma?.modules.find((m) => m.id === moduleId);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    if (diploma && module) setFav(isFavourite({ diplomaId, moduleId, name: module.name, diplomaName: diploma.name }));
  }, [diplomaId, moduleId, diploma, module]);

  if (!diploma || !module) return <p>Module not found.</p>;

  return (
    <section style={{ marginTop: 16, padding: 12, border: '1px solid #ddd', borderRadius: 8 }}>
      <h4>{module.name}</h4>
      <p><strong>Credits:</strong> {module.credits}</p>
      <p><strong>Overview:</strong> {module.overview}</p>

      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <Link to="/register" state={{ preselect: { diplomaId, moduleId } }}>
          <button>Register interest</button>
        </Link>
        <button
          className="secondary"
          onClick={() => setFav(isFavourite({ diplomaId, moduleId }) ? !toggleFavourite({ diplomaId, moduleId }) : !!toggleFavourite({
            diplomaId, moduleId, name: module.name, diplomaName: diploma.name
          }))}
        >
          {fav ? '★ Saved to Favourites' : '☆ Add to Favourites'}
        </button>
      </div>
    </section>
  );
}