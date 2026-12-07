import { usePortfolioData } from '../context/PortfolioDataContext';

export default function Skills() {
  const { skills: skillCategories } = usePortfolioData();

  return (
    <section id="skills" className="scroll-mt-20 py-10 md:py-12 px-6 md:px-12 max-w-4xl mx-auto">
      {/* Section Title */}
      <header className="mb-8 border-b border-gray-200 dark:border-slate-800 pb-4">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-primary dark:text-slate-100 leading-tight">
          Technical &amp; Academic Expertise
        </h1>
        <p className="font-sans text-sm text-gray-600 dark:text-slate-400 mt-1.5">
          Research Methodologies, Systems &amp; Academic Service
        </p>
      </header>

      {/* Balanced 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {skillCategories.map(category => (
          <div key={category.id} className="space-y-4">
            <h2 className="font-sans text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider border-b border-gray-200 dark:border-slate-800 pb-2">
              {category.title}
            </h2>

            <dl className="space-y-4">
              {category.skills.map((skill, i) => (
                <div key={i} className="space-y-1">
                  <dt className="font-sans text-sm font-semibold text-gray-900 dark:text-slate-100">
                    {skill.name}
                  </dt>
                  <dd className="font-sans text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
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
