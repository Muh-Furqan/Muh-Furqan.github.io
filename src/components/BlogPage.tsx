import { ArrowLeft, BookOpen, Calendar, Mic } from 'lucide-react';

export default function BlogPage() {
  const handleBackToPortfolio = () => {
    window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const plannedTopics = [
    {
      icon: Mic,
      title: 'Conferences & Presentations',
      description: 'Reflections and notes from international conferences, workshops, and academic talks.'
    },
    {
      icon: BookOpen,
      title: 'Research & Lab Activities',
      description: 'Behind-the-scenes notes on prototyping, user studies, and academic milestones.'
    },
    {
      icon: Calendar,
      title: 'Teaching & Academic Life',
      description: 'Experiences from university lecturing, mentoring capstone students, and scholarly events.'
    }
  ];

  return (
    <section className="py-10 md:py-12 px-6 md:px-12 max-w-4xl mx-auto min-h-[75vh]">
      <button
        onClick={handleBackToPortfolio}
        className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-sky-400 transition-colors mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Portfolio
      </button>

      <header className="mb-8 border-b border-gray-200 dark:border-slate-800 pb-4">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-primary dark:text-slate-100 leading-tight">
          Blog &amp; Academic Notes
        </h1>
        <p className="font-sans text-sm text-gray-600 dark:text-slate-400 mt-1.5">
          Field notes on conferences, research activities, and academic experiences.
        </p>
      </header>

      {/* Under Construction Notice (Clean Borderless Academic Style) */}
      <div className="border-l-2 border-primary dark:border-sky-400 pl-5 py-1 mb-10 space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-primary dark:text-sky-400 font-semibold">
          In Construction
        </p>
        <h2 className="font-display text-xl font-semibold text-gray-900 dark:text-slate-100">
          This page is currently under construction.
        </h2>
        <p className="font-sans text-sm text-gray-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          Upcoming posts will document conference attendance, research milestones, and academic activities. Please check back soon.
        </p>
      </div>

      {/* Planned Topics */}
      <div className="border-t border-gray-200 dark:border-slate-800 pt-6">
        <h3 className="font-sans text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-4">
          Planned Topics
        </h3>
        <div className="divide-y divide-gray-200 dark:divide-slate-800">
          {plannedTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <div key={topic.title} className="py-3.5 flex items-start gap-3">
                <Icon className="w-4 h-4 text-primary dark:text-sky-400 mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-sans text-sm font-semibold text-gray-900 dark:text-slate-100">
                    {topic.title}
                  </h4>
                  <p className="font-sans text-xs text-gray-600 dark:text-slate-400 leading-relaxed mt-0.5">
                    {topic.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
