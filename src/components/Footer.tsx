import { Mail, Linkedin, Globe, FileText, GraduationCap } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

interface FooterProps {
  onOpenCV: () => void;
  onOpenContact: () => void;
}

export default function Footer({ onOpenCV, onOpenContact }: FooterProps) {
  const { hero } = usePortfolioData();

  return (
    <footer className="bg-[#f6f5f2] border-t border-gray-200 w-full py-10 px-6 md:px-16 mt-20 select-none">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Credit Info */}
        <div className="font-sans text-xs text-gray-500 text-center md:text-left">
          © {new Date().getFullYear()} {hero?.name || 'Muhammad Furqan Rasyid'}
        </div>

        {/* Right Social & Actions wrapper */}
        <div className="flex flex-wrap gap-5 items-center justify-center font-sans text-xs">
          <button
            onClick={onOpenContact}
            className="text-gray-500 hover:text-primary transition-colors duration-200 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </button>

          <a
            href="https://www.linkedin.com/in/muhammad-furqan-rasyid-6a32951a6/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primary transition-colors duration-200 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn
          </a>

          <a
            href="https://scholar.google.com/citations?user=0BpWFwMAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primary transition-colors duration-200 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Scholar
          </a>

          <a
            href="https://www.researchgate.net/profile/Muhammad-Furqan-Rasyid?ev=hdr_xprf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primary transition-colors duration-200 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            ResearchGate
          </a>

          <a
            href="https://orcid.org/0009-0007-3393-5039"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primary transition-colors duration-200 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600" />
            ORCID
          </a>

          {/* Download CV Uppercase block button */}
          <button
            onClick={onOpenCV}
            className="bg-primary text-white px-4 py-2 rounded font-sans text-xs font-semibold hover:bg-primary/95 transition-all duration-200 uppercase tracking-widest flex items-center gap-1.5 shadow-sm active:scale-98 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Download CV
          </button>
        </div>
      </div>
    </footer>
  );
}
