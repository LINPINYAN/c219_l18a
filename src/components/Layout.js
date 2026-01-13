// src/components/Layout.jsx
import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>RP School of Infocomm — Course Enrolment</h1>
          <p className="muted">Explore diplomas, modules, and register your interest.</p>
        </div>
        <nav className="nav">
          <NavLink to="/diplomas" className={({ isActive }) => isActive ? 'active' : ''}>Diplomas</NavLink>
          <NavLink to="/register" className={({ isActive }) => isActive ? 'active' : ''}>Register</NavLink>
          <NavLink to="/faq" className={({ isActive }) => isActive ? 'active' : ''}>FAQ</NavLink>
          <NavLink to="/favourites" className={({ isActive }) => isActive ? 'active' : ''}>Favourites</NavLink>
        </nav>
      </header>
      <div className="section card">
        <Outlet />
      </div>
      <footer style={{ marginTop: 24, fontSize: 14, color: '#6b7280' }}>
        © {new Date().getFullYear()} Republic Polytechnic — Sample Portal
      </footer>
    </div>
  );
}