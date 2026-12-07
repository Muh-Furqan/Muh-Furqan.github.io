import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, Search, Filter, ExternalLink, ArrowUpDown, Layers, Grid } from 'lucide-react';
import { Publication } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { usePortfolioData } from '../context/PortfolioDataContext';

// ── Derive all unique tags from a publication list ─────────────────────────────
function getAllTags(pubs: { tags: string[] }[]): string[] {
  const set = new Set<string>();
  pubs.forEach(p => p.tags?.forEach(t => set.add(t)));
  return ['All Topics', ...Array.from(set).sort()];
}

// ── Derive all unique years from a publication list ────────────────────────────
function getAllYears(pubs: { year?: number }[]): string[] {
  const set = new Set<number>();
  pubs.forEach(p => {
    if (p.year && p.year > 0) set.add(p.year);
  });
  const sortedYears = Array.from(set).sort((a, b) => b - a);
  return ['All Years', ...sortedYears.map(String)];
}

// ── Bold the author's own name in bibliography author lists ────────────────────
function formatAuthors(authors: string): React.ReactNode {
  const regex = /(Muhammad Furqan Rasyid|M\.?\s*Furqan Rasyid|M\.?\s*F\.?\s*Rasyid|MF Rasyid|M Rasyid)/gi;
  const parts = authors.split(regex);
  return parts.map((part, idx) =>
    regex.test(part) ? (
      <strong key={idx} className="font-semibold text-gray-900 dark:text-slate-100">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

// ── Format a relative "last updated" label ─────────────────────────────────────
function formatUpdated(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch { return iso; }
}

export default function Publications() {
  const [searchQuery, setSearchQuery]   = useState('');
  const [selectedTag, setSelectedTag]   = useState('All Topics');
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [sortBy, setSortBy]             = useState<'newest' | 'cited' | 'oldest' | 'title'>('newest');
  const [groupByYear, setGroupByYear]   = useState(true);
  const [expandedPub, setExpandedPub]   = useState<string | null>(null);
  const [copiedPub,   setCopiedPub]     = useState<string | null>(null);

  const { publications, scholarStats, citationChart, lastUpdated } = usePortfolioData();

  // ── Metrics ─────────────────────────────────────────────────────────────────
  const totalCitations = scholarStats?.totalCitations ?? '—';
  const hIndex         = scholarStats?.hIndex         ?? '—';
  const i10Index       = scholarStats?.i10Index       ?? '—';
  const totalPapers    = scholarStats?.totalPapers    ?? publications.length;

  const citationData   = citationChart && citationChart.length > 0 ? citationChart : [];
  const formattedDate  = lastUpdated ? formatUpdated(lastUpdated) : 'Recently';

  // ── Filters & Options ───────────────────────────────────────────────────────
  const tagsList  = useMemo(() => getAllTags(publications), [publications]);
  const yearsList = useMemo(() => getAllYears(publications), [publications]);

  // Year counts mapping
  const yearCounts = useMemo(() => {
    const map: Record<string, number> = {};
    publications.forEach(p => {
      const y = String(p.year || 'Other');
      map[y] = (map[y] || 0) + 1;
    });
    return map;
  }, [publications]);

  // ── Copy BibTeX ─────────────────────────────────────────────────────────────
  const handleCopyBib = (pubId: string, bibtex?: string) => {
    if (!bibtex) return;
    navigator.clipboard.writeText(bibtex);
    setCopiedPub(pubId);
    setTimeout(() => setCopiedPub(null), 1800);
  };

  // ── Filtered & Sorted Publications ──────────────────────────────────────────
  const filteredPubs = useMemo(() => {
    const filtered = publications.filter((pub: Publication) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q);
      const matchesTag = selectedTag === 'All Topics' || pub.tags.includes(selectedTag);
      const matchesYear = selectedYear === 'All Years' || String(pub.year) === selectedYear;
      return matchesSearch && matchesTag && matchesYear;
    });

    // Sorting
    return filtered.sort((a, b) => {
      if (sortBy === 'newest') return (b.year || 0) - (a.year || 0);
      if (sortBy === 'oldest') return (a.year || 0) - (b.year || 0);
      if (sortBy === 'cited') return ((b as any).citedByCount || 0) - ((a as any).citedByCount || 0);
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return 0;
    });
  }, [publications, searchQuery, selectedTag, selectedYear, sortBy]);

  // ── Grouping by Year ────────────────────────────────────────────────────────
  const groupedByYear = useMemo(() => {
    const groups: { year: number | string; pubs: Publication[] }[] = [];
    const map = new Map<number | string, Publication[]>();

    filteredPubs.forEach(p => {
      const y = p.year || 'Other';
      if (!map.has(y)) {
        map.set(y, []);
      }
      map.get(y)!.push(p);
    });

    map.forEach((pubs, year) => {
      groups.push({ year, pubs });
    });

    // Sort year groups
    if (sortBy === 'oldest') {
      groups.sort((a, b) => Number(a.year) - Number(b.year));
    } else {
      groups.sort((a, b) => Number(b.year) - Number(a.year));
    }

    return groups;
  }, [filteredPubs, sortBy]);

  return (
    <section id="publications" className="scroll-mt-20 py-12 border-b border-gray-200 dark:border-slate-800 px-6 md:px-12 max-w-4xl mx-auto">

      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b border-gray-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-primary dark:text-slate-100">Publications</h2>
          <p className="font-sans text-xs text-gray-500 dark:text-slate-400 uppercase tracking-wider font-medium mt-1">
            Journal Articles &amp; Conference Proceedings
          </p>
        </div>
        <div className="mt-3 md:mt-0 flex flex-wrap items-center gap-3 text-xs font-sans text-gray-500 dark:text-slate-400">
          <span>Updated {formattedDate}</span>
          <span className="text-gray-300 dark:text-slate-700">·</span>
          <a
            href="https://scholar.google.com/citations?user=0BpWFwMAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary dark:text-sky-400 hover:underline font-medium inline-flex items-center gap-1"
          >
            Google Scholar <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Citation Summary & Chart */}
      <div className="bg-gray-50/60 dark:bg-slate-900/70 border border-gray-200 dark:border-slate-800 rounded-lg p-5 mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 dark:border-slate-800 pb-3">
          <h3 className="font-display text-base font-semibold text-primary dark:text-slate-100">
            Citations Over Time
          </h3>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-xs text-gray-600 dark:text-slate-300">
            <span><strong className="font-mono text-sm text-primary dark:text-sky-400">{totalCitations}</strong> Citations</span>
            <span className="text-gray-300 dark:text-slate-700">·</span>
            <span><strong className="font-mono text-sm text-primary dark:text-sky-400">{hIndex}</strong> h-index</span>
            <span className="text-gray-300 dark:text-slate-700">·</span>
            <span><strong className="font-mono text-sm text-primary dark:text-sky-400">{i10Index}</strong> i10-index</span>
            <span className="text-gray-300 dark:text-slate-700">·</span>
            <span><strong className="font-mono text-sm text-primary dark:text-sky-400">{totalPapers}</strong> Publications</span>
          </div>
        </div>

        <div className="h-[160px] w-full font-mono text-xs select-none">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={citationData} margin={{ top: 8, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCitations" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.22}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" strokeOpacity={0.3} />
              <XAxis dataKey="year" tickLine={false} axisLine={false} stroke="#64748b" />
              <YAxis tickLine={false} axisLine={false} stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#181c1e', borderRadius: '4px', border: 'none',
                  color: '#f3f4f6', fontFamily: 'monospace', fontSize: '11px'
                }}
                itemStyle={{ color: '#adc7f7' }}
                labelStyle={{ color: '#9ca3af', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="citations" stroke="#2563eb" strokeWidth={2}
                fillOpacity={1} fill="url(#colorCitations)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── SEARCH & MULTI-FILTER CONTROL BAR ─────────────────────────────────── */}
      <div className="space-y-4 mb-8 bg-gray-50/70 dark:bg-slate-900/70 p-4 rounded-lg border border-gray-200 dark:border-slate-800">
        
        {/* Row 1: Search Input + Sort + Group Toggle */}
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-grow">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
            <input
              id="pub-search"
              name="pub-search"
              type="text"
              placeholder="Search by paper title, co-author, venue, or keywords…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-md focus:outline-none focus:border-primary dark:focus:border-sky-400 text-sm bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 font-sans"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Sort Selector */}
            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 px-3 py-2 rounded-md text-xs font-medium text-gray-700 dark:text-slate-200">
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-500 dark:text-slate-400" />
              <span className="text-gray-500 dark:text-slate-400">Sort:</span>
              <select
                id="pub-sort"
                name="pub-sort"
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                className="bg-transparent focus:outline-none font-semibold text-gray-800 dark:text-slate-100 cursor-pointer"
              >
                <option value="newest" className="dark:bg-slate-800">Newest First</option>
                <option value="cited" className="dark:bg-slate-800">Most Cited</option>
                <option value="oldest" className="dark:bg-slate-800">Oldest First</option>
                <option value="title" className="dark:bg-slate-800">Title (A-Z)</option>
              </select>
            </div>

            {/* Group by Year View Mode Toggle */}
            <button
              onClick={() => setGroupByYear(!groupByYear)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-colors border cursor-pointer ${
                groupByYear
                  ? 'bg-primary dark:bg-sky-600 text-white border-primary dark:border-sky-600'
                  : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 border-gray-300 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
              title="Toggle timeline grouping by year"
            >
              {groupByYear ? <Layers className="w-3.5 h-3.5" /> : <Grid className="w-3.5 h-3.5" />}
              {groupByYear ? 'Grouped by Year' : 'Flat List'}
            </button>
          </div>
        </div>

        {/* Row 2: Year Selector Buttons (wraps cleanly, never clipped) */}
        <div className="pt-2 border-t border-gray-200/70 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5 font-sans text-xs">
            <span className="text-[11px] font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mr-1">
              Year:
            </span>
            {yearsList.map(y => {
              const count = y === 'All Years' ? publications.length : (yearCounts[y] || 0);
              const isActive = selectedYear === y;
              return (
                <button
                  key={y}
                  onClick={() => setSelectedYear(y)}
                  className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 text-xs ${
                    isActive
                      ? 'bg-primary dark:bg-sky-600 text-white'
                      : 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <span>{y}</span>
                  <span className={`text-[10px] font-mono ${
                    isActive ? 'text-white/80' : 'text-gray-400 dark:text-slate-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 3: Topic / Tag Filter Buttons (wraps cleanly, never clipped) */}
        <div className="pt-2 border-t border-gray-200/70 dark:border-slate-800 flex flex-wrap items-center gap-1.5 font-sans text-xs">
          <span className="text-[11px] font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mr-1">
            Topic:
          </span>
          {tagsList.map(t => {
            const isActive = selectedTag === t;
            return (
              <button
                key={t}
                onClick={() => setSelectedTag(t)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-primary dark:bg-sky-600 text-white'
                    : 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        {/* Result Counter & Active Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-sans text-gray-500 dark:text-slate-400">
          <p>
            Showing <span className="font-semibold text-gray-900 dark:text-slate-100">{filteredPubs.length}</span> of <span className="font-semibold text-gray-900 dark:text-slate-100">{publications.length}</span> publications
            {selectedYear !== 'All Years' && <span> in <strong className="text-primary dark:text-sky-400">{selectedYear}</strong></span>}
            {selectedTag !== 'All Topics' && <span> · <strong className="text-primary dark:text-sky-400">{selectedTag}</strong></span>}
          </p>

          {(selectedYear !== 'All Years' || selectedTag !== 'All Topics' || searchQuery) && (
            <button
              onClick={() => { setSelectedYear('All Years'); setSelectedTag('All Topics'); setSearchQuery(''); }}
              className="text-primary dark:text-sky-400 hover:underline font-medium cursor-pointer text-xs"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* ── PUBLICATIONS LISTING (Clean Academic Bibliography) ────────────────── */}
      {filteredPubs.length === 0 ? (
        <div className="py-12 bg-gray-50/60 dark:bg-slate-900/70 rounded-lg border border-gray-200 dark:border-slate-800 text-center text-gray-500 dark:text-slate-400 font-sans">
          <Filter className="w-10 h-10 stroke-1 mx-auto mb-3 text-gray-300 dark:text-slate-600" />
          <h4 className="text-base font-semibold text-gray-700 dark:text-slate-200">No publications found</h4>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Try selecting another year or topic filter, or search with different keywords.</p>
          <button
            onClick={() => { setSelectedYear('All Years'); setSelectedTag('All Topics'); setSearchQuery(''); }}
            className="mt-4 px-4 py-2 bg-primary dark:bg-sky-600 text-white text-xs font-medium rounded hover:opacity-90 transition-opacity cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : groupByYear && selectedYear === 'All Years' ? (
        /* Grouped by Year Bibliography */
        <div className="space-y-8">
          {groupedByYear.map(group => (
            <div key={String(group.year)}>
              {/* Clean Year Heading */}
              <div className="flex items-baseline justify-between border-b border-gray-300 dark:border-slate-700 pb-2 mb-2">
                <h3 className="font-display text-xl font-semibold text-primary dark:text-slate-100">
                  {group.year}
                </h3>
                <span className="font-mono text-xs text-gray-500 dark:text-slate-400">
                  {group.pubs.length} {group.pubs.length === 1 ? 'paper' : 'papers'}
                </span>
              </div>

              <div className="divide-y divide-gray-200/80 dark:divide-slate-800">
                {group.pubs.map((pub, idx) => (
                  <PublicationCard
                    key={pub.id}
                    pub={pub}
                    index={idx}
                    expandedPub={expandedPub}
                    setExpandedPub={setExpandedPub}
                    copiedPub={copiedPub}
                    handleCopyBib={handleCopyBib}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Flat List View */
        <div className="divide-y divide-gray-200/80 dark:divide-slate-800 border-t border-b border-gray-200/80 dark:border-slate-800">
          {filteredPubs.map((pub, index) => (
            <PublicationCard
              key={pub.id}
              pub={pub}
              index={index}
              expandedPub={expandedPub}
              setExpandedPub={setExpandedPub}
              copiedPub={copiedPub}
              handleCopyBib={handleCopyBib}
            />
          ))}
        </div>
      )}
    </section>
  );
}

interface PublicationCardProps {
  pub: Publication;
  index: number;
  expandedPub: string | null;
  setExpandedPub: (id: string | null) => void;
  copiedPub: string | null;
  handleCopyBib: (id: string, bibtex?: string) => void;
}

// ── SUB-COMPONENT: Clean Bibliography Entry ───────────────────────────────────
const PublicationCard: React.FC<PublicationCardProps> = ({
  pub,
  expandedPub,
  setExpandedPub,
  copiedPub,
  handleCopyBib
}) => {
  const cites = (pub as any).citedByCount;
  const pdfUrl = (pub as any).pdf_url;
  const scholarLink = (pub as any).scholarLink;

  return (
    <article className="py-4 space-y-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-display text-base sm:text-lg font-semibold text-gray-900 dark:text-slate-100 leading-snug">
          {pub.title}
        </h4>
        {cites !== undefined && cites > 0 && (
          <span className="font-mono text-xs text-gray-500 dark:text-slate-400 shrink-0">
            Cited by {cites}
          </span>
        )}
      </div>

      <p className="font-sans text-xs sm:text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
        {formatAuthors(pub.authors)}
      </p>

      <p className="font-sans text-xs text-gray-500 dark:text-slate-400">
        <span className="italic text-gray-700 dark:text-slate-300">{pub.venue}</span>
        {pub.year ? <span>, {pub.year}</span> : null}
      </p>

      {/* Abstract (expandable) */}
      <AnimatePresence>
        {expandedPub === pub.id && pub.abstract && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden bg-gray-50 dark:bg-slate-900 rounded p-4 border border-gray-200 dark:border-slate-800 text-xs text-gray-600 dark:text-slate-300 font-sans leading-relaxed mt-2"
          >
            <span className="font-semibold text-gray-800 dark:text-slate-100 uppercase tracking-wider text-[10px] block mb-1">Abstract</span>
            <p>{pub.abstract}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Action Links */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-sans">
        {pub.abstract && (
          <button
            onClick={() => setExpandedPub(expandedPub === pub.id ? null : pub.id)}
            className="text-primary dark:text-sky-400 hover:underline font-medium cursor-pointer"
          >
            {expandedPub === pub.id ? 'Hide Abstract' : 'Abstract'}
          </button>
        )}

        {pub.bibtex && (
          <button
            onClick={() => handleCopyBib(pub.id, pub.bibtex)}
            className="text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-sky-400 transition-colors inline-flex items-center gap-1 cursor-pointer font-medium"
          >
            {copiedPub === pub.id ? (
              <><Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /><span className="text-emerald-600 dark:text-emerald-400">Copied</span></>
            ) : (
              <><Copy className="w-3 h-3" /><span>BibTeX</span></>
            )}
          </button>
        )}

        {pub.doi && (
          <a
            href={`https://doi.org/${pub.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-sky-400 inline-flex items-center gap-1 font-medium"
          >
            DOI <ExternalLink className="w-3 h-3" />
          </a>
        )}

        {pdfUrl && (
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-sky-400 inline-flex items-center gap-1 font-medium"
          >
            PDF <ExternalLink className="w-3 h-3" />
          </a>
        )}

        {scholarLink && (
          <a
            href={scholarLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 dark:text-slate-400 hover:text-primary dark:hover:text-sky-400 inline-flex items-center gap-1"
          >
            Scholar <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </article>
  );
}
