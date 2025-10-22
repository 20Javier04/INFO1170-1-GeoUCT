import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../images/Logo_UCT-1024x1024-1.png';
import '../styles/test.css';

function Home() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/mapa');
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="UCTLogo" />
        <p className="text">Prototipo de GeoUCT en React.</p>
        <button className="start-button" onClick={handleStart}>
          Comenzar
        </button>
      </header>
    </div>
  );
}

export default Home;
