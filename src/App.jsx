import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar'; // Fixed: NavBar to Navbar
import Home from './Components/Home';
import Manifesto from './Components/Manifesto';
import Team from './Components/Team';
import Events from './Components/Events';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import Gallery from './Components/Gallery';
import Voting from './Components/Voting';
import Volunteer from './Components/Volunteer';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <Router>
      <div className="App">
        <ScrollToTop />
        <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/manifesto" element={<Manifesto />} />
          <Route path="/team" element={<Team />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/vote" element={<Voting />} />
          <Route path="/volunteer" element={<Volunteer />} />
        </Routes>
        <Footer activeSection={activeSection} />
      </div>
    </Router>
  );
}

export default App;