import { useState, useEffect} from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from './components/Navbar';
import ChristmasDealsPage from "./pages/ChristmasDealsPage";
import Footer from './components/Footer';
import Home from './pages/Home';
import Midea from './pages/Midea';
import Pana from './pages/Pana';
import Bruhm  from './pages/Bruhm';
import Royal from './pages/royal';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <Router>
      <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/christmas" element={<ChristmasDealsPage />} />
          <Route path ="/bruhm" element={<Bruhm />} />
           <Route path ="/midea" element={<Midea />} />
           <Route path ="/pana" element={<Pana />} /> 
           <Route path ="/royal" element={<Royal />} /> 
           
        </Routes>
      <Footer />
    </Router>
  );
}

