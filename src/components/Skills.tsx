import { usePortfolioData } from '../context/PortfolioDataContext';

export default function Skills() {
  const { skills: skillCategories } = usePortfolioData();

  return (
    <section id="skills" className="scroll-mt-20 py-12 mb-4 px-6 md:px-12 max-w-4xl mx-auto">
      {/* Section Title */}
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-primary dark:text-slate-100 mb-8 border-b border-gray-200 dark:border-slate-800 pb-4">
        Technical &amp; Academic Expertise
      </h2>

      {/* Balanced 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {skillCategories.map(category => (
          <div key={category.id} className="space-y-4">
            <h3 className="font-sans text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider border-b border-gray-100 dark:border-slate-800 pb-2">
              {category.title}
            </h3>

            <dl className="space-y-4">
              {category.skills.map((skill, i) => (
                <div key={i} className="space-y-1">
                  <dt className="font-sans text-sm font-semibold text-gray-900 dark:text-slate-100">
                    {skill.name}
                  </dt>
                  <dd className="font-sans text-xs text-gray-600 dark:text-slate-400 leading-relaxed">
                    {skill.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
