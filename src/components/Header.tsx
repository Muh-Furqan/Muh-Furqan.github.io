import { useState, useEffect } from 'react';
import { Menu, X, FileText, Mail } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

interface HeaderProps {
  onOpenCV: () => void;
  onOpenContact: () => void;
}

export default function Header({ onOpenCV, onOpenContact }: HeaderProps) {
  const { hero } = usePortfolioData();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Research', href: '#research' },
    { name: 'Publications', href: '#publications' },
    { name: 'Skills', href: '#skills' },
    { name: 'Blog', href: '#/blog' }
  ];

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#hero"
            className="font-display text-base sm:text-xl font-semibold text-primary tracking-tight select-none cursor-pointer whitespace-nowrap truncate max-w-[260px] sm:max-w-none"
          >
            {hero?.name || 'Muhammad Furqan Rasyid'}
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-6 items-center">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-500 hover:text-primary transition-colors duration-200 font-sans text-xs uppercase tracking-wider font-semibold"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={onOpenContact}
              className="text-gray-500 hover:text-primary transition-colors duration-200 font-sans text-xs uppercase tracking-wider font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              Inquire
            </button>
            <button
              onClick={onOpenCV}
              className="bg-primary text-white px-4 py-2 rounded font-sans text-xs font-semibold hover:bg-primary/95 transition-all duration-200 uppercase tracking-wider flex items-center gap-1.5 shadow-sm active:scale-[0.98] cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              View CV
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1 text-primary hover:bg-gray-100 rounded transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-30 bg-primary/20 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-40 p-6 flex flex-col gap-6 transition-transform duration-300 md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center pb-4 border-b border-gray-150">
          <span className="font-display text-lg font-semibold text-primary">Menu</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-gray-400 hover:text-gray-600 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-primary transition-colors font-sans text-sm font-semibold py-1 border-b border-gray-50"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenContact();
            }}
            className="text-gray-600 hover:text-primary transition-colors font-sans text-sm font-semibold py-1 border-b border-gray-50 flex items-center gap-2 text-left"
          >
            <Mail className="w-4 h-4 text-gray-400" />
            Leave Message
          </button>
        </div>

        <div className="mt-auto flex flex-col gap-2.5">
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenCV();
            }}
            className="w-full bg-primary text-white py-2.5 rounded font-sans text-xs font-semibold hover:bg-primary/95 transition-all uppercase tracking-wider text-center flex items-center justify-center gap-1.5"
          >
            <FileText className="w-4 h-4" />
            View Academic CV
          </button>
        </div>
      </div>
    </>
  );
}
