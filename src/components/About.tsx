import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

interface AboutProps {
  isBioExpandedByDefault: boolean;
}

export default function About({ isBioExpandedByDefault: _isBioExpandedByDefault }: AboutProps) {
  const { biography, timeline: timelineEvents } = usePortfolioData();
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
    <section id="about" className="scroll-mt-24 py-16 border-b border-gray-200/80 px-6 md:px-16 max-w-[1200px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {/* Left Column: Section Heading */}
        <div className="md:col-span-3">
          <div className="md:sticky md:top-24">
            <h2 className="font-display text-3xl font-semibold text-primary">
              About
            </h2>
            <p className="font-sans text-xs text-gray-500 uppercase tracking-wider font-medium mt-1.5">
              Academic Profile
            </p>
          </div>
        </div>

        {/* Right Column: Biography, Research Focus & Appointments */}
        <div className="md:col-span-9 flex flex-col gap-8">
          <div className="space-y-4 text-gray-700 font-sans text-base leading-relaxed">
            <p className="font-medium text-gray-900 text-lg leading-relaxed">
              {biography.short}
            </p>
            <p className="text-gray-600">
              {biography.detailed}
            </p>
            <p className="text-gray-600">
              {biography.methodology}
            </p>
          </div>

          {/* Research Focus (Clean Typographic Grid) */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider mb-5">
              Research Focus
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {biography.whatIDo.map((item, i) => (
                <div key={i} className="border-l-2 border-gray-200 pl-4 space-y-1.5">
                  <h4 className="font-sans font-semibold text-gray-900 text-sm">{item.title}</h4>
                  <p className="font-sans text-xs text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Subtle Availability Note & Timeline Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gray-200 pt-5">
            {biography.status && (
              <p className="font-sans text-xs text-gray-600">
                <span className="font-semibold text-primary">Collaborate:</span> {biography.status}
              </p>
            )}

            <button
              onClick={handleToggleTimeline}
              className="text-primary hover:text-primary/80 transition-colors font-sans text-sm font-medium inline-flex items-center gap-1.5 focus:outline-none cursor-pointer shrink-0"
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
          <div ref={timelineRef} className="scroll-mt-24">
            <AnimatePresence>
              {showTimeline && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25 }}
                  className="pt-2"
                >
                  <h3 className="font-display text-xl font-semibold text-primary mb-5">
                    Education &amp; Academic Appointments
                  </h3>
                  <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
                    {timelineEvents.map((event) => (
                      <div
                        key={event.id}
                        className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                      >
                        <div className="sm:col-span-3 font-mono text-xs text-gray-500">
                          {event.year}
                        </div>
                        <div className="sm:col-span-9 space-y-1">
                          <h4 className="font-sans font-semibold text-gray-900 text-sm">
                            {event.title}
                          </h4>
                          <p className="font-sans text-xs font-medium text-primary/80">
                            {event.institution}
                          </p>
                          <p className="font-sans text-xs text-gray-600 leading-relaxed pt-0.5">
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
      </div>
    </section>
  );
}
