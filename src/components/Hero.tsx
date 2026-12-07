import { motion } from 'motion/react';
import { FileText, BookOpen, GraduationCap, Mail, ExternalLink } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

interface HeroProps {
  onReadBio: () => void;
}

export default function Hero({ onReadBio }: HeroProps) {
  const { hero, biography, cvData } = usePortfolioData();

  return (
    <section
      id="hero"
      className="scroll-mt-24 border-b border-gray-200/80 pb-16 pt-28 md:pt-36 mb-12 px-6 md:px-16 max-w-[1200px] mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
      >
        {/* Left Column: Academic Identity & Research Focus */}
        <div className="lg:col-span-8 space-y-5">
          <p className="font-sans text-xs md:text-sm font-medium text-gray-500 tracking-wide">
            {hero?.affiliation || 'Ph.D. Graduate, Nara Institute of Science and Technology (NAIST), Japan'}
          </p>

          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-primary leading-tight tracking-tight">
              {hero?.name || 'Muhammad Furqan Rasyid, Dr.Eng.'}
            </h1>
            <p className="font-sans text-base md:text-lg font-medium text-gray-700">
              Human-Computer Interaction, Computer Vision &amp; Context-Aware Systems
            </p>
          </div>

          <p className="font-sans text-base text-gray-600 max-w-2xl leading-relaxed">
            {hero?.description || 'Researching Human-Computer Interaction, Digital Well-being, and Context-Aware Blink Interventions.'}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#publications"
              className="bg-primary text-white px-5 py-2.5 rounded text-center hover:bg-primary/90 transition-colors font-sans text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Publications
            </a>
            <button
              onClick={onReadBio}
              className="border border-gray-300 bg-white px-5 py-2.5 rounded text-gray-700 hover:bg-gray-50 transition-colors font-sans text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-gray-500" />
              Biography &amp; CV
            </button>
          </div>
        </div>

        {/* Right Column: Researcher Profile Card */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={biography?.profileImage || './profile.jpg'}
                alt={hero?.name || 'Muhammad Furqan Rasyid'}
                className="w-20 h-24 object-cover object-top rounded border border-gray-200 shrink-0"
              />
              <div className="min-w-0">
                <p className="font-sans text-xs font-semibold text-primary uppercase tracking-wider">
                  Dr.Eng. (NAIST, 2026)
                </p>
                <p className="font-sans text-xs text-gray-600 mt-1 leading-snug">
                  Ubiquitous Computing Systems Lab
                </p>
                <p className="font-sans text-xs text-gray-500 mt-0.5">
                  Nara, Japan
                </p>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-3 flex flex-wrap gap-x-4 gap-y-2 font-sans text-xs text-gray-600">
              <a
                href={`mailto:${cvData?.email || 'muhammadfurqan218@gmail.com'}`}
                className="hover:text-primary inline-flex items-center gap-1 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-gray-400" />
                Email
              </a>
              <a
                href="https://scholar.google.com/citations?user=0BpWFwMAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary inline-flex items-center gap-1 transition-colors"
              >
                <GraduationCap className="w-3.5 h-3.5 text-gray-400" />
                Google Scholar
              </a>
              <a
                href="https://orcid.org/0009-0007-3393-5039"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary inline-flex items-center gap-1 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                ORCID
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
