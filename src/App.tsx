import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Research from './components/Research';
import Publications from './components/Publications';
import Skills from './components/Skills';
import Footer from './components/Footer';
import CVModal from './components/CVModal';
import ContactModal from './components/ContactModal';
import AdminPage from './components/AdminPage';
import BlogPage from './components/BlogPage';
import { PortfolioDataProvider } from './context/PortfolioDataContext';

export default function App() {
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleReadBio = () => {
    setIsBioExpanded(true);
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isAdminRoute =
    route === '#/furqan-secret-portal' ||
    route === '#furqan-secret-portal' ||
    route === '#/admin' ||
    route === '#admin';

  const isBlogRoute = route === '#/blog' || route === '#blog';

  return (
    <PortfolioDataProvider>
      {isAdminRoute ? (
        <AdminPage />
      ) : (
        <div className="min-h-screen bg-[#fcfcfb] text-[#1f2937] antialiased">
          {/* Top Navigation Bar */}
          <Header 
            onOpenCV={() => setIsCVOpen(true)} 
            onOpenContact={() => setIsContactOpen(true)}
          />

          {/* Main Content Area */}
          <main className="relative">
            {isBlogRoute ? (
              <BlogPage />
            ) : (
              <>
                {/* Hero Banner Section */}
                <Hero onReadBio={handleReadBio} />

                {/* Biography / About Section */}
                <About isBioExpandedByDefault={isBioExpanded} />

                {/* Research Projects */}
                <Research />

                {/* Scientific literature & Citations graphs */}
                <Publications />

                {/* Expertise categorizations */}
                <Skills />
              </>
            )}
          </main>

          {/* Footer information bar */}
          <Footer 
            onOpenCV={() => setIsCVOpen(true)} 
            onOpenContact={() => setIsContactOpen(true)} 
          />

          {/* Floating Interactive Modals */}
          <CVModal 
            isOpen={isCVOpen} 
            onClose={() => setIsCVOpen(false)} 
          />
          <ContactModal 
            isOpen={isContactOpen} 
            onClose={() => setIsContactOpen(false)} 
          />
        </div>
      )}
    </PortfolioDataProvider>
  );
}
