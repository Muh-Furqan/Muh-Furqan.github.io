import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Star, Sparkles } from 'lucide-react';
import { skillCategories } from '../data';

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState<{ name: string; level: string; desc: string } | null>(null);

  return (
    <section id="skills" className="py-20 mb-12 px-6 md:px-16 max-w-[1200px] mx-auto">
      {/* Section Title */}
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary mb-12 border-b border-gray-100 pb-4">
        Skills &amp; Expertise
      </h2>

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
        {skillCategories.map(category => (
          <div key={category.id} className="space-y-6">
            <h3 className="font-sans text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest">
              {category.title}
            </h3>

            {/* Tags wrapper */}
            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill, i) => (
                <div
                  key={i}
                  onMouseEnter={() => setActiveSkill({ name: skill.name, level: skill.level, desc: skill.description })}
                  onMouseLeave={() => setActiveSkill(null)}
                  className="bg-gray-100 hover:bg-primary/5 border border-gray-250/20 text-gray-700 hover:text-primary font-sans text-xs md:text-sm px-4 py-2 rounded-sm cursor-pointer transition-all duration-200 select-none flex items-center gap-1.5 active:scale-98"
                >
                  <span>{skill.name}</span>
                  {skill.level === 'Advanced' && <Star className="w-3 h-3 text-amber-500 fill-amber-500 shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Explanatory details card on hover */}
      <div className="mt-12 h-20 relative">
        <AnimatePresence mode="wait">
          {activeSkill ? (
            <motion.div
              key={activeSkill.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-gray-50 border border-gray-200 p-5 rounded-lg max-w-xl flex gap-4 items-start"
            >
              <Sparkles className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <div className="flex gap-2 items-center">
                  <h4 className="font-sans font-bold text-gray-900 text-sm">{activeSkill.name}</h4>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-150 px-2 py-0.5 rounded">
                    {activeSkill.level}
                  </span>
                </div>
                <p className="font-sans text-xs text-gray-500 mt-1.5 leading-normal">{activeSkill.desc}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="default"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="font-sans text-xs text-gray-400 flex items-center gap-2 select-none"
            >
              <HelpCircle className="w-4.5 h-4.5" />
              <span>Hover over any skill tag to view detailed proficiency level and description.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
