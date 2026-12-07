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

      {/* Research Projects List (Clean Academic Style, No SaaS Boxes) */}
      <div className="divide-y divide-gray-200 dark:divide-slate-800">
        {researchProjects.map((project) => (
          <article key={project.id} className="py-6 first:pt-0 last:pb-0 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-primary dark:text-slate-100">
                {project.title}
              </h3>
              <span className="font-sans text-xs text-gray-500 dark:text-slate-400">
                {project.category}
              </span>
            </div>

            <p className="font-sans text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>

            <ul className="space-y-1.5 pl-5 list-disc text-xs text-gray-600 dark:text-slate-400 font-sans">
              {project.highlights.map((hl, idx) => (
                <li key={idx} className="leading-relaxed">
                  <strong className="text-gray-900 dark:text-slate-200 font-semibold">{hl.version}:</strong>{' '}
                  {hl.description}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
