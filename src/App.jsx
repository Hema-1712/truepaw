import React, { useState, useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

// React Router
import { HashRouter, Routes, Route } from "react-router-dom";

// Components
import About from './components/About';
import Consult from './components/Consult';
import Pharm from './components/Pharm';
import Home from './components/Home';
import Log from './components/Log';
import Sign from './components/Sign';
import Store from './components/Store';

function App() {
  const [count, setCount] = useState(0);

  // Initialize AOS animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Store" element={<Store />} />
        <Route path="/Pharm" element={<Pharm />} />
        <Route path="/Sign" element={<Sign />} />
        <Route path="/Log" element={<Log />} />
        <Route path="/Consult" element={<Consult />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
