// src/components/DiplomaModules.jsx
import { Link, Outlet, useParams } from 'react-router-dom';
import { diplomas } from '../data';

export default function DiplomaModules() {
  const { diplomaId } = useParams();
  const diploma = diplomas.find((d) => d.id === diplomaId);

  if (!diploma) {
    return <p>Diploma not found.</p>;
  }

  return (
    <div>
      <h3>{diploma.name} — Modules</h3>
      <ul style={{ display: 'grid', gap: 8, paddingLeft: 16 }}>
        {diploma.modules.map((m) => (
          <li key={m.id} style={{ listStyle: 'circle' }}>
            <Link to={`/diplomas/${diploma.id}/${m.id}`}>{m.name}</Link>
            <span style={{ marginLeft: 8, fontSize: 12, color: '#666' }}>
              {m.credits} credits
            </span>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 12 }}>
        <Link to="/register" state={{ preselect: { diplomaId: diploma.id } }}>
          Register interest in this diploma
        </Link>
      </div>

      <Outlet />
    </div>
  );
}