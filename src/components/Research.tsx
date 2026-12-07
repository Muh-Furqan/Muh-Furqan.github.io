import { usePortfolioData } from '../context/PortfolioDataContext';

export default function Research() {
  const { projects: researchProjects } = usePortfolioData();

  return (
    <section id="research" className="scroll-mt-20 py-10 md:py-12 px-6 md:px-12 max-w-4xl mx-auto">
      {/* Section Header */}
      <header className="mb-8 border-b border-gray-200 dark:border-slate-800 pb-4">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-primary dark:text-slate-100 leading-tight">
          Research
        </h1>
        <p className="font-sans text-sm text-gray-600 dark:text-slate-400 mt-1.5">
          Selected Projects &amp; System Architecture
        </p>
      </header>

      {/* Research Projects List (Clean Academic Style, No SaaS Boxes) */}
      <div className="divide-y divide-gray-200 dark:divide-slate-800">
        {researchProjects.map((project) => (
          <article key={project.id} className="py-6 first:pt-0 last:pb-0 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-primary dark:text-slate-100">
                {project.title}
              </h2>
              <span className="font-sans text-xs text-gray-500 dark:text-slate-400">
                {project.category}
              </span>
            </div>

            <p className="font-sans text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>

            <ul className="space-y-1.5 pl-5 list-disc text-sm text-gray-600 dark:text-slate-400 font-sans">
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
