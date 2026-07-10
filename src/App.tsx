import { useState, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Research from './components/Research';
import Publications from './components/Publications';
import Skills from './components/Skills';
import Footer from './components/Footer';
import CVModal from './components/CVModal';
import ContactModal from './components/ContactModal';

export default function App() {
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isBioExpanded, setIsBioExpanded] = useState(false);

  const handleReadBio = () => {
    setIsBioExpanded(true);
    // Smooth scroll to About section
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f7fafc] text-[#181c1e] antialiased">
      {/* Top Navigation Bar */}
      <Header 
        onOpenCV={() => setIsCVOpen(true)} 
        onOpenContact={() => setIsContactOpen(true)} 
      />

      {/* Main Content Area */}
      <main className="relative">
        {/* Hero Banner Section */}
        <Hero onReadBio={handleReadBio} />

        {/* Biography / About Section */}
        <About isBioExpandedByDefault={isBioExpanded} />

        {/* Key Projects & Interactive Lab simulation */}
        <Research />

        {/* Scientific literature & Citations graphs */}
        <Publications />

        {/* Expertise categorizations */}
        <Skills />
      </main>

      {/* Footer information bar */}
      <Footer 
        onOpenCV={() => setIsCVOpen(true)} 
        onOpenContact={() => setIsContactOpen(true)} 
      />

      {/* Floating Interactive modals */}
      <CVModal 
        isOpen={isCVOpen} 
        onClose={() => setIsCVOpen(false)} 
      />
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </div>
  );
}
