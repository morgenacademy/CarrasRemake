import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './components/Home/Home';
import Groepen from './pages/Groepen';
import Kinderfeestjes from './pages/Kinderfeestjes';
import Catering from './pages/Catering';
import WerkenBij from './pages/WerkenBij';
import Agenda from './pages/Agenda';

import Lunch from './pages/Lunch';
import Borrel from './pages/Borrel';
import Tapas from './pages/Tapas';
import Bedankt from './pages/Bedankt';

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/groepen" element={<Groepen />} />
        <Route path="/kinderfeestjes" element={<Kinderfeestjes />} />
        <Route path="/catering" element={<Catering />} />
        <Route path="/werken-bij" element={<WerkenBij />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/lunch" element={<Lunch />} />
        <Route path="/borrel" element={<Borrel />} />
        <Route path="/tapas" element={<Tapas />} />
        <Route path="/bedankt" element={<Bedankt />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
