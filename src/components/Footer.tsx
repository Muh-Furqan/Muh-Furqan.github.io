import { Mail, Linkedin, Globe, FileText, GraduationCap } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

interface FooterProps {
  onOpenCV: () => void;
  onOpenContact: () => void;
}

export default function Footer({ onOpenCV, onOpenContact }: FooterProps) {
  const { hero } = usePortfolioData();

  return (
    <footer className="bg-gray-50/70 dark:bg-slate-900/60 border-t border-gray-200 dark:border-slate-800 w-full py-8 px-6 md:px-12 mt-12 select-none">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left Credit Info */}
        <div className="font-sans text-xs text-gray-500 dark:text-slate-400 text-center md:text-left">
          © {new Date().getFullYear()} {hero?.name || 'Muhammad Furqan Rasyid'}
        </div>

        {/* Right Social & Actions wrapper */}
        <div className="flex flex-wrap gap-4 items-center justify-center font-sans text-xs">
          <button
            onClick={onOpenContact}
            className="text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-sky-400 transition-colors font-medium flex items-center gap-1 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </button>

          <a
            href="https://www.linkedin.com/in/muhammad-furqan-rasyid-6a32951a6/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-sky-400 transition-colors font-medium flex items-center gap-1 cursor-pointer"
          >
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn
          </a>

          <a
            href="https://scholar.google.com/citations?user=0BpWFwMAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-sky-400 transition-colors font-medium flex items-center gap-1 cursor-pointer"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Scholar
          </a>

          <a
            href="https://www.researchgate.net/profile/Muhammad-Furqan-Rasyid?ev=hdr_xprf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-sky-400 transition-colors font-medium flex items-center gap-1 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            ResearchGate
          </a>

          <a
            href="https://orcid.org/0009-0007-3393-5039"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-sky-400 transition-colors font-medium flex items-center gap-1 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ORCID
          </a>

          <button
            onClick={onOpenCV}
            className="bg-primary dark:bg-sky-600 text-white px-3.5 py-1.5 rounded font-sans text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            CV
          </button>
        </div>
      </div>
    </footer>
  );
}
