import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import ContactSection from './sections/ContactSection';
import AdminPage from './admin/AdminPage';

function App() {
  const [isAdmin, setIsAdmin] = useState(() =>
    window.location.pathname.replace(/\/+$/, '') === '/admin'
  );

  useEffect(() => {
    const onPopState = () => {
      setIsAdmin(window.location.pathname.replace(/\/+$/, '') === '/admin');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (isAdmin) {
    return <AdminPage />;
  }

  return (
    <div style={{ background: '#0C0C0C', overflowX: 'clip' }}>
      {/* Navbar is outside all sections — always fixed at top */}
      <Navbar />

      {/* All sections below */}
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}

export default App;