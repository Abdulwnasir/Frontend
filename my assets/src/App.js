import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Spinner from './components/layout/Spinner';
import BackToTop from './components/layout/BackToTop';
import Home from './pages/Home';
import About from './pages/About';
import Causes from './pages/Causes';
import Services from './pages/Services';
import Donate from './pages/Donate';
import Team from './pages/Team';
import Testimonial from './pages/Testimonial';
import Contact from './pages/Contact';
import './assets/css/style.css';
import { initializeAnimations, initializeCarousel, initializeTestimonialCarousel } from './utils/animations';

function App() {
  useEffect(() => {
    // Initialize animations after component mounts
    initializeAnimations();
    initializeCarousel();
    initializeTestimonialCarousel();
  }, []);

  return (
    <Router>
      <div className="App">
        <Spinner />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/causes" element={<Causes />} />
          <Route path="/services" element={<Services />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/team" element={<Team />} />
          <Route path="/testimonial" element={<Testimonial />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}

export default App; 