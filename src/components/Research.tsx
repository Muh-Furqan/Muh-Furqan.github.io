import { usePortfolioData } from '../context/PortfolioDataContext';

export default function Research() {
  const { projects: researchProjects } = usePortfolioData();

  return (
    <section id="research" className="scroll-mt-20 py-12 border-b border-gray-200 dark:border-slate-800 px-6 md:px-12 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="mb-8 border-b border-gray-200 dark:border-slate-800 pb-4">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-primary dark:text-slate-100">
          Research
        </h2>
        <p className="font-sans text-xs text-gray-500 dark:text-slate-400 uppercase tracking-wider font-medium mt-1">
          Selected Projects &amp; System Architecture
        </p>
      </div>

      {/* Research Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {researchProjects.map((project) => (
          <article
            key={project.id}
            className="bg-gray-50/60 dark:bg-slate-900/70 border border-gray-200 dark:border-slate-800 rounded-lg p-5 flex flex-col justify-start"
          >
            <span className="text-primary/80 dark:text-sky-400 font-sans text-[10px] font-semibold uppercase tracking-wider mb-1.5">
              {project.category}
            </span>
            <h3 className="font-display text-lg font-bold text-primary dark:text-slate-100 mb-2.5 leading-snug">
              {project.title}
            </h3>
            <p className="font-sans text-xs text-gray-600 dark:text-slate-300 mb-5 leading-relaxed">
              {project.description}
            </p>

            <div className="space-y-3.5 pt-4 border-t border-gray-200 dark:border-slate-800 mt-auto">
              {project.highlights.map((hl, idx) => (
                <div key={idx} className="border-l-2 border-primary/25 dark:border-sky-500/40 pl-3 py-0.5">
                  <h4 className="font-sans font-semibold text-xs text-gray-900 dark:text-slate-100">
                    {hl.version}
                  </h4>
                  <p className="font-sans text-xs text-gray-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {hl.description}
                  </p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
