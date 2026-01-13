// src/components/Favourites.jsx
import { Link } from 'react-router-dom';
import { getFavourites, toggleFavourite } from '../lib/favourites';

export default function Favourites() {
  const favs = getFavourites();

  if (favs.length === 0) {
    return (
      <div>
        <h2>Favourites</h2>
        <p>You haven’t saved any modules yet. Browse diplomas and tap “Add to Favourites”.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Favourites</h2>
      <ul className="grid grid-2" style={{ paddingLeft: 0 }}>
        {favs.map((f) => (
          <li key={`${f.diplomaId}-${f.moduleId}`} className="card" style={{ listStyle: 'none', padding: 16 }}>
            <h3 style={{ marginBottom: 4 }}>{f.name}</h3>
            <p className="muted">{f.diplomaName}</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <Link to={`/diplomas/${f.diplomaId}/${f.moduleId}`}><button>View module</button></Link>
              <button className="secondary" onClick={() => { toggleFavourite(f); location.reload(); }}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}