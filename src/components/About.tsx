import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, Calendar, GraduationCap, Briefcase, Award, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { biography, timelineEvents } from '../data';

interface AboutProps {
  isBioExpandedByDefault: boolean;
}

export default function About({ isBioExpandedByDefault }: AboutProps) {
  const [showTimeline, setShowTimeline] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="w-5 h-5 text-primary" />;
      case 'research':
        return <Briefcase className="w-5 h-5 text-primary" />;
      case 'teaching':
        return <Users className="w-5 h-5 text-primary" />;
      case 'award':
        return <Award className="w-5 h-5 text-primary" />;
      default:
        return <Calendar className="w-5 h-5 text-primary" />;
    }
  };

  const handleToggleTimeline = () => {
    setShowTimeline(!showTimeline);
    if (!showTimeline) {
      setTimeout(() => {
        timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <section id="about" className="py-20 border-b border-gray-100 px-6 md:px-16 max-w-[1200px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        {/* Left Column: Heading & Photo */}
        <div className="md:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary">
                About
              </h2>
              <p className="font-sans text-xs text-gray-400 uppercase tracking-wider font-semibold mt-2 block">
                Academic profile &amp; path
              </p>
            </div>
            <div className="aspect-[3/4] w-full rounded-lg overflow-hidden border border-gray-200/80 shadow-sm bg-gray-50">
              <img 
                src="./profile.jpg" 
                alt="Muhammad Furqan Rasyid" 
                className="w-full h-full object-cover object-center transition-all duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Bio details */}
        <div className="md:col-span-8 flex flex-col gap-6">
          <div className="bg-white border border-gray-200/60 p-8 rounded-lg shadow-xs hover:shadow-md transition-shadow duration-300">
            {/* Bio texts */}
            <div className="space-y-4 text-gray-600 font-sans text-base leading-relaxed">
              <p className="font-medium text-gray-900 text-lg">
                {biography.short}
              </p>
              <p className="text-gray-600">
                {biography.detailed}
              </p>
              <p className="text-gray-600">
                {biography.methodology}
              </p>
            </div>

            {/* What I Do cards */}
            <div className="mt-8">
              <h3 className="font-sans text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">What I Do</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {biography.whatIDo.map((item, i) => {
                  const icons = [Briefcase, Users, Lightbulb];
                  const colors = ['text-indigo-500', 'text-emerald-500', 'text-amber-500'];
                  const bgs = ['hover:bg-indigo-50/40 hover:border-indigo-200', 'hover:bg-emerald-50/40 hover:border-emerald-200', 'hover:bg-amber-50/40 hover:border-amber-200'];
                  const Icon = icons[i];
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className={`bg-gray-50 border border-gray-100 rounded-lg p-4 transition-all duration-200 ${bgs[i]}`}
                    >
                      <Icon className={`w-5 h-5 mb-2 ${colors[i]}`} />
                      <h4 className="font-sans font-bold text-gray-900 text-sm mb-1">{item.title}</h4>
                      <p className="font-sans text-xs text-gray-500 leading-relaxed">{item.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Seeking / Callout Box */}
            {biography.status && (
              <div className="bg-gray-50 border-l-4 border-primary p-5 rounded-r mt-6">
                <p className="font-sans text-sm text-primary font-semibold flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <span>{biography.status}</span>
                </p>
              </div>
            )}

            {/* Toggle Timeline Action */}
            <div className="mt-6 flex justify-start">
              <button
                onClick={handleToggleTimeline}
                className="text-primary hover:text-primary/80 transition-colors font-sans text-sm font-semibold flex items-center gap-1.5 focus:outline-none"
              >
                {showTimeline ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Hide Academic Journey
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    View Academic Journey &amp; Education
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Timeline Section */}
          <div ref={timelineRef} className="scroll-mt-24">
            <AnimatePresence>
              {showTimeline && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.4 }}
                  className="mt-6"
                >
                  <h3 className="font-display text-xl font-bold text-primary mb-6">Academic &amp; Research Journey</h3>
                  <div className="relative border-l border-gray-200 pl-6 ml-3 space-y-8">
                    {timelineEvents.map((event, index) => (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                        key={event.id}
                        className="relative"
                      >
                        {/* Circle Indicator */}
                        <span className="absolute -left-[37px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-white border border-gray-200 shadow-sm">
                          {getIcon(event.iconType)}
                        </span>

                        {/* Event Content */}
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary/5 text-primary text-[10px] font-mono font-bold mb-1">
                            {event.year}
                          </span>
                          <h4 className="font-sans font-bold text-gray-900 text-base">{event.title}</h4>
                          <p className="font-sans font-medium text-sm text-gray-500 mt-0.5">{event.institution}</p>
                          <p className="font-sans text-sm text-gray-600 mt-2 leading-relaxed max-w-2xl">{event.description}</p>
                        </div>
                      </motion.div>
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
