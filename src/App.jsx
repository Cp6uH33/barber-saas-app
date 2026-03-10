import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Ovi fajlovi još ne postoje, napravićemo ih u sledećem koraku
import ClientPage from './pages/ClientPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta za klijente (Naslovna strana i rezervacija) */}
        <Route path="/" element={<ClientPage />} />
        
        {/* Ruta za Vlasnika (Pregled i odobravanje rezervacija) */}
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
