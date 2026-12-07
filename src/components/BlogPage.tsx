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
    <section className="pt-28 pb-20 px-6 md:px-16 max-w-[1000px] mx-auto min-h-[75vh]">
      <button
        onClick={handleBackToPortfolio}
        className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-gray-600 hover:text-primary transition-colors mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Portfolio
      </button>

      <header className="border-b border-gray-200 pb-6 mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-primary">
          Blog &amp; Academic Notes
        </h1>
        <p className="font-sans text-sm text-gray-600 mt-2">
          Field notes on conferences, research activities, and academic experiences.
        </p>
      </header>

      {/* Under Construction Notice */}
      <div className="bg-white border border-gray-200 rounded-lg p-8 mb-10 space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
          In Construction
        </p>
        <h2 className="font-display text-xl font-semibold text-gray-900">
          This page is currently under construction.
        </h2>
        <p className="font-sans text-sm text-gray-600 leading-relaxed max-w-2xl">
          Upcoming posts will document conference attendance, research milestones, and academic activities. Please check back soon.
        </p>
      </div>

      {/* Planned Topics */}
      <div>
        <h3 className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider mb-5">
          Planned Topics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plannedTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <div
                key={topic.title}
                className="bg-white border border-gray-200 rounded-lg p-5 space-y-2"
              >
                <Icon className="w-4 h-4 text-primary" />
                <h4 className="font-sans text-sm font-semibold text-gray-900">
                  {topic.title}
                </h4>
                <p className="font-sans text-xs text-gray-600 leading-relaxed">
                  {topic.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
