import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  FileText,
  Mail,
  Sun,
  Moon,
  GraduationCap,
  Linkedin,
  Globe,
  Github
} from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

interface SidebarProps {
  onOpenCV: () => void;
  onOpenContact: () => void;
  currentRoute: string;
}

export default function Sidebar({ onOpenCV, onOpenContact, currentRoute }: SidebarProps) {
  const { hero, biography, cvData } = usePortfolioData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>(() => {
    try {
      const saved = localStorage.getItem('font_size');
      if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
    } catch {
      // ignore
    }
    return 'md';
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const pxMap = { sm: '15px', md: '17px', lg: '19px' };
    document.documentElement.style.fontSize = pxMap[fontSize];
    try {
      localStorage.setItem('font_size', fontSize);
    } catch {
      // ignore
    }
  }, [fontSize]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const navLinks = [
    { name: 'About', href: '#/about' },
    { name: 'Research', href: '#/research' },
    { name: 'Projects', href: '#/projects' },
    { name: 'Publications', href: '#/publications' },
    { name: 'Expertise', href: '#/expertise' },
    { name: 'Blog', href: '#/blog' }
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    window.location.hash = href;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-6">
      <div className="space-y-6">
        {/* Site Name / Home Link */}
        <div>
          <a
            href="#/about"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#/about');
            }}
            className="font-display text-xl font-bold text-primary dark:text-slate-100 leading-snug block hover:opacity-85 transition-opacity"
          >
            {hero?.name || 'Muhammad Furqan Rasyid, Dr.Eng.'}
          </a>
          <p className="font-sans text-xs text-gray-500 dark:text-slate-400 mt-1.5 leading-relaxed">
            Dr.Eng. in Information Science · NAIST Ubiquitous Computing Systems Lab · Nara, Japan
          </p>
        </div>

        {/* Portrait */}
        <div className="w-36 aspect-[3/4] overflow-hidden border border-gray-300 dark:border-slate-700 bg-gray-100 dark:bg-slate-800">
          <img
            src={biography?.profileImage || './profile.jpg'}
            alt={hero?.name || 'Muhammad Furqan Rasyid'}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Compact Academic & Social Icon Row */}
        <div className="flex flex-wrap items-center gap-3 text-gray-500 dark:text-slate-400">
          <a
            href={`mailto:${cvData?.email || 'muhammadfurqan218@gmail.com'}`}
            title="Email"
            aria-label="Email"
            className="hover:text-primary dark:hover:text-sky-400 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="https://scholar.google.com/citations?user=0BpWFwMAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            title="Google Scholar"
            aria-label="Google Scholar"
            className="hover:text-primary dark:hover:text-sky-400 transition-colors"
          >
            <GraduationCap className="w-4 h-4" />
          </a>
          <a
            href="https://orcid.org/0009-0007-3393-5039"
            target="_blank"
            rel="noopener noreferrer"
            title="ORCID"
            aria-label="ORCID"
            className="hover:text-primary dark:hover:text-sky-400 transition-colors"
          >
            <Globe className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/Muh-Furqan"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            aria-label="GitHub"
            className="hover:text-primary dark:hover:text-sky-400 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-furqan-rasyid-6a32951a6/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            aria-label="LinkedIn"
            className="hover:text-primary dark:hover:text-sky-400 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

        {/* Vertical Navigation */}
        <nav aria-label="Sidebar Navigation" className="border-t border-gray-200 dark:border-slate-800 pt-4 flex flex-col gap-1.5">
          {navLinks.map((link) => {
            const normalizedRoute = currentRoute || '#/about';
            const isActive =
              normalizedRoute === link.href ||
              (link.href === '#/about' && (normalizedRoute === '' || normalizedRoute === '#' || normalizedRoute === '#about')) ||
              (link.href === '#/expertise' && (normalizedRoute === '#skills' || normalizedRoute === '#/skills'));
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`py-1 text-sm font-sans transition-colors ${
                  isActive
                    ? 'text-primary dark:text-sky-400 font-bold underline underline-offset-4'
                    : 'text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-white hover:underline underline-offset-4'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Bottom Links */}
      <div className="pt-4 border-t border-gray-200 dark:border-slate-800 flex items-center gap-4 text-xs font-sans">
        <button
          onClick={() => {
            setMobileOpen(false);
            onOpenCV();
          }}
          className="text-primary dark:text-sky-400 hover:underline font-semibold inline-flex items-center gap-1 cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          CV
        </button>
        <span className="text-gray-300 dark:text-slate-700">·</span>
        <button
          onClick={() => {
            setMobileOpen(false);
            onOpenContact();
          }}
          className="text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-sky-400 hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
        >
          <Mail className="w-3.5 h-3.5" />
          Contact
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Top-Right Floating Controls: Font Size + Theme Toggle */}
      <div className="fixed top-3.5 right-4 z-50 flex items-center gap-2">
        <div
          role="group"
          aria-label="Font size"
          className="flex items-center border border-gray-200 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 backdrop-blur text-xs font-sans divide-x divide-gray-200 dark:divide-slate-700"
        >
          {(
            [
              { id: 'sm', label: 'A-' },
              { id: 'md', label: 'A' },
              { id: 'lg', label: 'A+' }
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              onClick={() => setFontSize(opt.id)}
              aria-label={`Set font size ${opt.id}`}
              title={`Font size: ${opt.id === 'sm' ? 'Compact' : opt.id === 'md' ? 'Default' : 'Large'}`}
              className={`px-2 py-1.5 transition-colors cursor-pointer ${
                fontSize === opt.id
                  ? 'text-primary dark:text-sky-400 font-bold underline underline-offset-4'
                  : 'text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setIsDark(!isDark)}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
          className="p-2 border border-gray-200 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 backdrop-blur text-gray-700 dark:text-slate-200 hover:text-primary dark:hover:text-sky-300 transition-colors cursor-pointer"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Top Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-gray-200 dark:border-slate-800 px-4 flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar"
          className="p-1.5 text-primary dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 rounded cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="font-display text-base font-semibold text-primary dark:text-slate-100 truncate pr-36">
          {hero?.name || 'Muhammad Furqan Rasyid, Dr.Eng.'}
        </span>
      </header>

      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-72 bg-gray-50/90 dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 overflow-y-auto z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Slide-Out Sidebar */}
      <aside
        className={`lg:hidden fixed top-0 left-0 bottom-0 w-72 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 z-50 overflow-y-auto transition-transform duration-200 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          onClick={() => setMobileOpen(false)}
          aria-label="Close sidebar"
          className="absolute top-3 right-3 p-1.5 text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white rounded cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        {sidebarContent}
      </aside>
    </>
  );
}
