import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import About from './components/About';
import Research from './components/Research';
import Publications from './components/Publications';
import Skills from './components/Skills';
import Footer from './components/Footer';
import CVModal from './components/CVModal';
import ContactModal from './components/ContactModal';
import AdminPage from './components/AdminPage';
import BlogPage from './components/BlogPage';
import ProjectsPage from './components/ProjectsPage';
import { PortfolioDataProvider } from './context/PortfolioDataContext';

export default function App() {
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const isAdminRoute =
    route === '#/furqan-secret-portal' ||
    route === '#furqan-secret-portal' ||
    route === '#/admin' ||
    route === '#admin';

  const renderPage = () => {
    switch (route) {
      case '#/research':
      case '#research':
        return <Research />;
      case '#/projects':
      case '#projects':
        return <ProjectsPage />;
      case '#/publications':
      case '#publications':
        return <Publications />;
      case '#/expertise':
      case '#expertise':
      case '#/skills':
      case '#skills':
        return <Skills />;
      case '#/blog':
      case '#blog':
        return <BlogPage />;
      default:
        return <About isBioExpandedByDefault={false} />;
    }
  };

  return (
    <PortfolioDataProvider>
      {isAdminRoute ? (
        <AdminPage />
      ) : (
        <div className="min-h-screen bg-[#fcfcfb] dark:bg-[#0d1117] text-[#1f2937] dark:text-slate-200 antialiased transition-colors duration-200">
          {/* Fixed Left Sidebar (Desktop) & Mobile Drawer */}
          <Sidebar
            onOpenCV={() => setIsCVOpen(true)}
            onOpenContact={() => setIsContactOpen(true)}
            currentRoute={route}
          />

          {/* Main Reading Column */}
          <div className="lg:pl-72 flex flex-col min-h-screen">
            <main className="flex-grow pt-16 lg:pt-8">
              {renderPage()}
            </main>

            <Footer
              onOpenCV={() => setIsCVOpen(true)}
              onOpenContact={() => setIsContactOpen(true)}
            />
          </div>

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
