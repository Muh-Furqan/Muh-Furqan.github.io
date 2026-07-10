import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Copy, Check, Search, Filter, HelpCircle, BarChart2, BookOpen, Quote } from 'lucide-react';
import { publications, citationData } from '../data';
import { Publication } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function Publications() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [expandedPub, setExpandedPub] = useState<string | null>(null);
  const [copiedPub, setCopiedPub] = useState<string | null>(null);

  // Available tags list
  const tagsList = ['All', 'HCI', 'Digital Health', 'Machine Learning', 'Systematic Review'];

  // Copy BibTeX handler
  const handleCopyBib = (pubId: string, bibtex?: string) => {
    if (!bibtex) return;
    navigator.clipboard.writeText(bibtex);
    setCopiedPub(pubId);
    setTimeout(() => setCopiedPub(null), 1800);
  };

  // Filter papers
  const filteredPubs = publications.filter((pub: Publication) => {
    const matchesSearch =
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.venue.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTag = selectedTag === 'All' || pub.tags.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  return (
    <section id="publications" className="py-20 border-b border-gray-100 px-6 md:px-16 max-w-[1200px] mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-gray-100 pb-4">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary">Recent Publications</h2>
          <p className="font-sans text-xs text-gray-400 uppercase tracking-wider font-semibold mt-2">
            Academic papers, journal entries, and literature surveys
          </p>
        </div>
      </div>

      {/* Citations Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        {/* Left: Interactive Graph (8 Cols) */}
        <div className="lg:col-span-8 bg-white border border-gray-200/60 p-6 rounded-lg shadow-xs">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-base font-bold text-primary flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-indigo-500" />
              Academic Citations Over Time
            </h3>
            <span className="text-[10px] font-mono font-bold uppercase text-gray-400 bg-gray-50 border border-gray-150 px-2.5 py-1 rounded">
              Updated June 2026
            </span>
          </div>

          <div className="h-[200px] w-full font-mono text-xs select-none">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={citationData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCitations" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#002045" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#002045" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f4f6" />
                <XAxis dataKey="year" tickLine={false} axisLine={false} stroke="#9ca3af" />
                <YAxis tickLine={false} axisLine={false} stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#181c1e', 
                    borderRadius: '4px', 
                    border: 'none', 
                    color: '#f3f4f6',
                    fontFamily: 'JetBrains Mono',
                    fontSize: '11px'
                  }}
                  itemStyle={{ color: '#adc7f7' }}
                  labelStyle={{ color: '#9ca3af', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="citations" 
                  stroke="#002045" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorCitations)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Scientific Metrics (4 Cols) */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-4">
          <div className="bg-white border border-gray-200/60 p-5 rounded-lg flex flex-col justify-center items-center text-center">
            <Quote className="w-5 h-5 text-indigo-400 mb-2 stroke-1" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400">Total Citations</span>
            <span className="font-mono text-3xl font-bold text-primary mt-1">180</span>
          </div>

          <div className="bg-white border border-gray-200/60 p-5 rounded-lg flex flex-col justify-center items-center text-center">
            <BookOpen className="w-5 h-5 text-indigo-400 mb-2 stroke-1" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400">h-index</span>
            <span className="font-mono text-3xl font-bold text-primary mt-1">5</span>
          </div>

          <div className="bg-white border border-gray-200/60 p-5 rounded-lg flex flex-col justify-center items-center text-center">
            <FileText className="w-5 h-5 text-indigo-400 mb-2 stroke-1" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400">i10-index</span>
            <span className="font-mono text-3xl font-bold text-primary mt-1">4</span>
          </div>

          <div className="bg-white border border-gray-200/60 p-5 rounded-lg flex flex-col justify-center items-center text-center">
            <HelpCircle className="w-5 h-5 text-indigo-400 mb-2 stroke-1" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400">Publications</span>
            <span className="font-mono text-3xl font-bold text-primary mt-1">6</span>
          </div>
        </div>
      </div>

      {/* Searching & Filter Chips */}
      <div className="space-y-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search bar */}
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by keywords, venue, co-authors..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm bg-gray-50 focus:bg-white transition-colors font-sans"
            />
          </div>

          {/* Tag Chips filter */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 shrink-0 font-sans text-xs font-semibold">
            {tagsList.map(t => (
              <button
                key={t}
                onClick={() => setSelectedTag(t)}
                className={`px-3 py-2 rounded-sm whitespace-nowrap transition-all ${
                  selectedTag === t
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-250'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Publications Cards list */}
      <div className="space-y-6">
        {filteredPubs.length === 0 ? (
          <div className="py-12 bg-white rounded-lg border border-gray-200/60 text-center text-gray-400 font-sans">
            <Filter className="w-12 h-12 stroke-1 mx-auto mb-2.5" />
            <p className="text-sm font-semibold">No publications match your criteria</p>
            <p className="text-xs text-gray-500 mt-0.5">Try searching for other terms or resetting filters.</p>
          </div>
        ) : (
          filteredPubs.map((pub: Publication) => (
            <div
              key={pub.id}
              className="bg-white border border-gray-200/60 p-6 sm:p-8 rounded-lg shadow-xs hover:border-primary/30 transition-all duration-300 flex flex-col md:flex-row gap-6 items-start"
            >
              {/* Left visual icon (Desktop only) */}
              <div className="hidden md:flex flex-col items-center pt-1 shrink-0">
                <div className="w-12 h-12 rounded bg-primary/5 flex items-center justify-center">
                  <FileText className="text-primary w-6 h-6 stroke-[1.5]" />
                </div>
              </div>

              {/* Main Information */}
              <div className="flex-grow space-y-3">
                <h3 className="font-display text-xl font-semibold text-gray-900 tracking-tight">
                  {pub.title}
                </h3>
                
                <p className="font-sans text-base text-primary font-semibold leading-none">
                  {pub.authors}
                </p>

                <p className="font-sans text-sm text-gray-500 font-medium">
                  Accepted in <span className="font-semibold text-gray-800 italic">{pub.venue}</span> ({pub.year})
                </p>

                {/* Tag chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {pub.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-gray-50 border border-gray-250/50 text-gray-600 font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Abstract expandable block */}
                <AnimatePresence>
                  {expandedPub === pub.id && pub.abstract && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden bg-gray-50 rounded-md p-5 border border-gray-200 text-xs text-gray-600 font-sans leading-relaxed space-y-2 mt-4"
                    >
                      <span className="font-bold text-gray-800 uppercase tracking-widest text-[9px] block">
                        Scientific Abstract
                      </span>
                      <p>{pub.abstract}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Action panel: Expand Abstract, Bibtex copy, DOI link */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100 mt-4 text-xs font-semibold font-sans">
                  {pub.abstract && (
                    <button
                      onClick={() => setExpandedPub(expandedPub === pub.id ? null : pub.id)}
                      className="text-primary hover:text-primary/80 transition-colors cursor-pointer"
                    >
                      {expandedPub === pub.id ? 'Hide Abstract' : 'Read Abstract'}
                    </button>
                  )}

                  {pub.bibtex && (
                    <button
                      onClick={() => handleCopyBib(pub.id, pub.bibtex)}
                      className="text-gray-500 hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      {copiedPub === pub.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-emerald-500 font-bold">BibTeX Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy BibTeX Reference</span>
                        </>
                      )}
                    </button>
                  )}

                  {pub.doi && (
                    <span className="text-gray-400 font-mono text-[10px] font-bold uppercase flex items-center gap-1 select-all">
                      DOI: {pub.doi}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
