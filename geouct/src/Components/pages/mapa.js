import React, { useState } from 'react';
import '../styles/mapa.css';

function Mapa() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mapa-container">
      <h1>*mapa de la universidad*</h1>

      {/* Botón circular flotante */}
      <button className="fab" onClick={() => setOpen(true)}>+</button>

      {/* Panel deslizante */}
      <div className={`bottom-sheet ${open ? "open" : ""}`}>
        <div className="sheet-header">
          <h2>Buscar una Sala</h2>
          <button className="close-btn" onClick={() => setOpen(false)}>×</button>
        </div>

        {/* Listas desplegables */}
        <div className="sheet-content">
          <label>Seleccione el Campus:</label>
          <select>
            <option value="">Seleccione...</option> {/*a la base de datos */}
            <option value="A">Null</option>
          </select>

          <label>Seleccione el Edificio:</label>
          <select>
            <option value="">Seleccione...</option> {/*a la base de datos */}
            <option value="1">Null</option>
          </select>
          <label>Seleccione la Sala:</label>
          <select>
            <option value="">Seleccione...</option> {/*a la base de datos */}
            <option value="1">Null</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Mapa;
