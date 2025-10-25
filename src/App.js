import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import MusicForm from './components/MusicForm';
import FreePlayer from './components/FreePlayer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/form" element={<MusicForm />} />
            <Route path="/player" element={<FreePlayer />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;