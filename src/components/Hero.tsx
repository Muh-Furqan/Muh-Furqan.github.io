import { motion } from 'motion/react';
import { Eye, BookOpen, ChevronDown } from 'lucide-react';

interface HeroProps {
  onReadBio: () => void;
}

export default function Hero({ onReadBio }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex flex-col justify-center items-start border-b border-gray-100 pb-16 pt-32 mb-16 px-6 md:px-16 max-w-[1200px] mx-auto overflow-hidden"
    >
      {/* Decorative ambient visual representing Eye Tracking/Blink data flow */}
      <div className="absolute right-0 top-1/4 w-[300px] md:w-[450px] h-[300px] md:h-[450px] rounded-full bg-radial from-primary/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl"
      >
        {/* Affiliation Tag */}
        <h2 className="font-sans text-xs md:text-sm font-semibold text-gray-500 mb-4 uppercase tracking-widest leading-none">
          Nara Institute of Science and Technology (NAIST)
        </h2>

        {/* Main Title */}
        <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mb-6 leading-tight max-w-3xl tracking-tight">
          PhD Candidate in Information Sciences
        </h1>

        {/* Core Research Scope */}
        <p className="font-sans text-base md:text-xl text-gray-600 max-w-2xl mb-10 leading-relaxed font-normal">
          Researching Human-Computer Interaction, Digital Well-being, and Context-Aware Blink Interventions. Focused on mitigating digital eye strain through high-performance software and hardware systems.
        </p>

        {/* Interactive Action Triggers */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
          <a
            href="#publications"
            className="bg-primary text-white px-6 py-3 rounded text-center hover:bg-primary/95 transition-all font-sans text-sm font-semibold flex items-center justify-center gap-2 shadow-sm cursor-pointer active:scale-[0.98]"
          >
            <Eye className="w-4 h-4" />
            View Publications
          </a>
          <button
            onClick={onReadBio}
            className="border border-gray-300 px-6 py-3 rounded text-gray-700 hover:bg-gray-50 transition-all font-sans text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
          >
            <BookOpen className="w-4 h-4 text-gray-400" />
            Read Bio
          </button>
        </div>
      </motion.div>

      {/* Floating indicators / Scroll hint */}
      <div className="absolute bottom-4 left-6 md:left-16 flex items-center gap-2 text-gray-400 animate-bounce">
        <ChevronDown className="w-4 h-4" />
        <span className="font-sans text-[10px] uppercase tracking-wider font-semibold">Scroll down to explore</span>
      </div>
    </section>
  );
}
