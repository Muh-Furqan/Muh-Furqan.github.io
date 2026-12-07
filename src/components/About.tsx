import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

interface AboutProps {
  isBioExpandedByDefault: boolean;
}

export default function About({ isBioExpandedByDefault: _isBioExpandedByDefault }: AboutProps) {
  const { hero, biography, timeline: timelineEvents } = usePortfolioData();
  const [showTimeline, setShowTimeline] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  const handleToggleTimeline = () => {
    setShowTimeline(!showTimeline);
    if (!showTimeline) {
      setTimeout(() => {
        timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <section id="about" className="scroll-mt-20 py-10 md:py-12 border-b border-gray-200 dark:border-slate-800 px-6 md:px-12 max-w-4xl mx-auto">
      {/* Main Page Title (Book Layout Top Header) */}
      <header className="mb-8 border-b border-gray-200 dark:border-slate-800 pb-6">
        <p className="font-sans text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
          {hero?.affiliation || 'Ph.D. Graduate, Nara Institute of Science and Technology (NAIST), Japan'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-primary dark:text-slate-100 leading-tight">
          {hero?.name || 'Muhammad Furqan Rasyid, Dr.Eng.'}
        </h1>
        <p className="font-sans text-base text-gray-600 dark:text-slate-300 mt-1.5">
          Human-Computer Interaction, Computer Vision &amp; Context-Aware Systems
        </p>
      </header>

      <div className="flex flex-col gap-8">
        <div className="space-y-4 text-gray-700 dark:text-slate-300 font-sans text-base leading-relaxed">
          <p className="font-medium text-gray-900 dark:text-slate-100 text-lg leading-relaxed">
            {biography.short}
          </p>
          <p>{biography.detailed}</p>
          <p>{biography.methodology}</p>
        </div>

        {/* Research Focus (Clean Typographic Grid) */}
        <div className="border-t border-gray-200 dark:border-slate-800 pt-6">
          <h2 className="font-sans text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-5">
            Research Focus
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {biography.whatIDo.map((item, i) => (
              <div key={i} className="border-l-2 border-gray-200 dark:border-slate-700 pl-4 space-y-1.5">
                <h3 className="font-sans font-semibold text-gray-900 dark:text-slate-100 text-sm">{item.title}</h3>
                <p className="font-sans text-xs text-gray-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Collaboration Note & Timeline Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gray-200 dark:border-slate-800 pt-5">
          {biography.status && (
            <p className="font-sans text-xs text-gray-600 dark:text-slate-400">
              <span className="font-semibold text-primary dark:text-sky-400">Collaborate:</span> {biography.status}
            </p>
          )}

          <button
            onClick={handleToggleTimeline}
            className="text-primary dark:text-sky-400 hover:opacity-80 transition-opacity font-sans text-sm font-medium inline-flex items-center gap-1.5 focus:outline-none cursor-pointer shrink-0"
          >
            {showTimeline ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Hide Education &amp; Appointments
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                View Education &amp; Appointments
              </>
            )}
          </button>
        </div>

        {/* CV-Style Education & Appointments Table */}
        <div ref={timelineRef} className="scroll-mt-20">
          <AnimatePresence>
            {showTimeline && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
                className="pt-2"
              >
                <h3 className="font-display text-xl font-semibold text-primary dark:text-slate-100 mb-4">
                  Education &amp; Academic Appointments
                </h3>
                <div className="divide-y divide-gray-200 dark:divide-slate-800 border-t border-b border-gray-200 dark:border-slate-800">
                  {timelineEvents.map((event) => (
                    <div
                      key={event.id}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                    >
                      <div className="sm:col-span-3 font-mono text-xs text-gray-500 dark:text-slate-400">
                        {event.year}
                      </div>
                      <div className="sm:col-span-9 space-y-1">
                        <h4 className="font-sans font-semibold text-gray-900 dark:text-slate-100 text-sm">
                          {event.title}
                        </h4>
                        <p className="font-sans text-xs font-medium text-primary/80 dark:text-sky-400">
                          {event.institution}
                        </p>
                        <p className="font-sans text-xs text-gray-600 dark:text-slate-400 leading-relaxed pt-0.5">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
