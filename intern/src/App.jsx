import './App.css';

import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';
import FloatingButtons from './FloatingButtons/FloatingButtons';
import Home from './Pages/Home';
import About from './Pages/About';
import Projects from './Pages/Projects';
import Services from './Pages/Services';
import ServiceDetail from './Pages/ServiceDetail';
import Contact from './Pages/Contact';
import Vmgo from './Pages/Vmgo';
import History from './Pages/History';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/vmgo" element={<Vmgo />} />
        <Route path="/history" element={<History />} />
      </Routes>
      <Footer />
      <FloatingButtons />
    </>
  );
}
