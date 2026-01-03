import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import {
  HomePage,
  ContactPage,
  TeamPage,
  AboutPage,
  ServicesPage,
  SupermarketPage,
  CafePage,
  BoutiquePage,
  SparePartsPage
} from './pages';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/supermarket" element={<SupermarketPage />} />
        <Route path="/cafe" element={<CafePage />} />
        <Route path="/boutique" element={<BoutiquePage />} />
        <Route path="/spare-parts" element={<SparePartsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
