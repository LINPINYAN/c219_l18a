// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import DiplomaList from './components/DiplomaList';
import DiplomaModules from './components/DiplomaModules';
import ModuleDetail from './components/ModuleDetail';
import Register from './components/Register';
import NotFound from './components/NotFound';
import Favourites from './components/Favourites';
import FAQ from './components/FAQ';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/diplomas" replace />} />
          <Route path="diplomas" element={<DiplomaList />}>
            <Route path=":diplomaId" element={<DiplomaModules />}>
              <Route path=":moduleId" element={<ModuleDetail />} />
            </Route>
          </Route>
          <Route path="register" element={<Register />} />
          <Route path="favourites" element={<Favourites />} />   
          <Route path="faq" element={<FAQ />} />                 
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
