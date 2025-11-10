import { useEffect, useState } from 'react';
import { Route, BrowserRouter as Router, Routes, useNavigate, useLocation } from 'react-router-dom';
import BirrePage from './components/BirrePage';
import ContattiPage from './components/ContattiPage';
import EventiPage from './components/EventiPage';
import Footer from './components/Footer';
import Homepage from './components/Homepage';
import Navigation from './components/Navigation';
import PartnerPage from './components/PartnerPage';
import ScrollToTop from './components/ScrollToTop';
import EventDetail from './components/EventDetail';
import BeerDetailsPage from './components/BeerDetailsPage';

// Wrapper per usare useNavigate/useLocation a livello App
function AppWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentPage = location.pathname;

  return (
    <>
      <Navigation currentPage={currentPage} navigate={navigate} scrolled={scrolled} />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Homepage navigate={navigate} />} />
        <Route path="/birre" element={<BirrePage navigate={navigate} />} />
        <Route path="/birre/:id" element={<BeerDetailsPage />} />
        <Route path="/eventi" element={<EventiPage navigate={navigate} />} />
        <Route path="/partner" element={<PartnerPage navigate={navigate} />} />
        <Route path="/contatti" element={<ContattiPage navigate={navigate} />} />
        <Route path="/eventi/:id" element={<EventDetail />} />
      </Routes>
      <Footer navigate={navigate} />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}
