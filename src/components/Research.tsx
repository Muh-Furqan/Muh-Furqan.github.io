import { usePortfolioData } from '../context/PortfolioDataContext';

export default function Research() {
  const { projects: researchProjects } = usePortfolioData();

  return (
    <section id="research" className="scroll-mt-24 py-16 border-b border-gray-200/80 px-6 md:px-16 max-w-[1200px] mx-auto">
      {/* Section Header */}
      <div className="mb-10 border-b border-gray-200 pb-4">
        <h2 className="font-display text-3xl font-semibold text-primary">
          Research
        </h2>
        <p className="font-sans text-xs text-gray-500 uppercase tracking-wider font-medium mt-1.5">
          Selected Projects &amp; System Architecture
        </p>
      </div>

      {/* Research Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {researchProjects.map((project) => (
          <article
            key={project.id}
            className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col justify-start"
          >
            <span className="text-primary/80 font-sans text-[11px] font-semibold uppercase tracking-wider mb-2">
              {project.category}
            </span>
            <h3 className="font-display text-xl font-bold text-primary mb-3 leading-snug">
              {project.title}
            </h3>
            <p className="font-sans text-sm text-gray-600 mb-6 leading-relaxed">
              {project.description}
            </p>

            <div className="space-y-4 pt-5 border-t border-gray-100 mt-auto">
              {project.highlights.map((hl, idx) => (
                <div key={idx} className="border-l-2 border-primary/25 pl-3.5 py-0.5">
                  <h4 className="font-sans font-semibold text-xs text-gray-900">
                    {hl.version}
                  </h4>
                  <p className="font-sans text-xs text-gray-600 mt-0.5 leading-relaxed">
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
