// src/components/DiplomaList.jsx
import { Link, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { diplomas } from '../data';
import SearchBar from './SearchBar';

export default function DiplomaList() {
  const { pathname } = useLocation();
  const [params, setParams] = useSearchParams();
  const query = params.get('q')?.toLowerCase() || '';

  const filtered = diplomas
    .map((d) => ({
      ...d,
      modules: d.modules.filter((m) =>
        [m.name, m.overview].some((t) => t.toLowerCase().includes(query))
      ),
    }))
    .filter((d) =>
      [d.name, d.description].some((t) => t.toLowerCase().includes(query)) || d.modules.length > 0
    );

  return (
    <div>
      <h2>Diplomas</h2>
      <SearchBar
        onChange={(val) => {
          if (val) setParams({ q: val });
          else setParams({});
        }}
      />
      <ul className="grid grid-3" style={{ paddingLeft: 0 }}>
        {filtered.map((d) => (
          <li key={d.id} className="card" style={{ listStyle: 'none', padding: 16 }}>
            <Link to={`/diplomas/${d.id}`}><h3>{d.name}</h3></Link>
            <p style={{ color: '#6b7280' }}>{d.description}</p>
            <div className="grid" style={{ marginTop: 8 }}>
              {d.modules.slice(0, 3).map((m) => (
                <span key={m.id} className="badge">{m.name}</span>
              ))}
            </div>
          </li>
        ))}
      </ul>

      {pathname !== '/diplomas' && (
        <>
          <hr />
          <Outlet />
        </>
      )}
    </div>
  );
}