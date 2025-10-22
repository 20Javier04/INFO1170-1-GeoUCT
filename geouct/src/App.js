import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Components/pages/test.js';
import Mapa from './Components/pages/mapa.js';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />   {/* Pantalla principal */}
        <Route path="/mapa" element={<Mapa />} /> {/* Pantalla de mapa */}
      </Routes>
    </Router>
  );
}

export default App;