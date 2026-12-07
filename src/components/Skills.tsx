import { usePortfolioData } from '../context/PortfolioDataContext';

export default function Skills() {
  const { skills: skillCategories } = usePortfolioData();

  return (
    <section id="skills" className="scroll-mt-24 py-16 mb-8 px-6 md:px-16 max-w-[1200px] mx-auto">
      {/* Section Title */}
      <h2 className="font-display text-3xl font-semibold text-primary mb-10 border-b border-gray-200 pb-4">
        Technical &amp; Academic Expertise
      </h2>

      {/* Balanced 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        {skillCategories.map(category => (
          <div key={category.id} className="space-y-4">
            <h3 className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100 pb-2">
              {category.title}
            </h3>

            <dl className="space-y-4">
              {category.skills.map((skill, i) => (
                <div key={i} className="space-y-1">
                  <dt className="font-sans text-sm font-semibold text-gray-900">
                    {skill.name}
                  </dt>
                  <dd className="font-sans text-xs text-gray-600 leading-relaxed">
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
