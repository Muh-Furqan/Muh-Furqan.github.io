import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Copy, Check, Search, Filter, BarChart2, BookOpen, Quote, RefreshCw, ExternalLink } from 'lucide-react';
import { publications as staticPublications, citationData as staticCitationData } from '../data';
import { Publication } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

// ── Types for live scholar data ────────────────────────────────────────────────
interface ScholarStats {
  totalCitations: number;
  hIndex: number;
  i10Index: number;
  totalPapers: number;
}
interface CitationPoint { year: string; citations: number; papers: number; }
interface LivePublication {
  id: string; title: string; authors: string; venue: string;
  year: number; citedByCount?: number; tags: string[]; doi?: string | null;
  openAlexId?: string; bibtex?: string; abstract?: string;
}
interface ScholarData {
  lastUpdated: string;
  stats: ScholarStats;
  citationChart: CitationPoint[];
  publications: LivePublication[];
}

// ── Derive all unique tags from a publication list ─────────────────────────────
function getAllTags(pubs: { tags: string[] }[]): string[] {
  const set = new Set<string>();
  pubs.forEach(p => p.tags.forEach(t => set.add(t)));
  return ['All', ...Array.from(set).sort()];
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
  const [selectedTag, setSelectedTag]   = useState('All');
  const [expandedPub, setExpandedPub]   = useState<string | null>(null);
  const [copiedPub,   setCopiedPub]     = useState<string | null>(null);

  // Live data state — starts from static fallback, upgrades to fetched data
  const [liveData,   setLiveData]   = useState<ScholarData | null>(null);
  const [fetchStatus, setFetchStatus] = useState<'loading' | 'live' | 'fallback'>('loading');

  // ── Fetch scholar_data.json on mount ────────────────────────────────────────
  useEffect(() => {
    const controller = new AbortController();
    fetch('./scholar_data.json', { signal: controller.signal, cache: 'no-cache' })
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then((data: ScholarData) => {
        // Always store fetched data (for stats/chart), even if publications list is empty
        setLiveData(data);
        if (data.publications && data.publications.length > 0) {
          setFetchStatus('live');     // Full live mode: use fetched publications too
        } else {
          setFetchStatus('fallback'); // Partial: use fetched stats but static publications
        }
      })
      .catch(() => setFetchStatus('fallback'));
    return () => controller.abort();
  }, []);

  // ── Resolve which data source to use ────────────────────────────────────────
  const isLive         = fetchStatus === 'live'  && liveData !== null;
  const hasData        = fetchStatus !== 'loading' && liveData !== null;
  // Publications list: use live if available, else static
  const publications   = isLive ? (liveData!.publications as Publication[]) : staticPublications;
  // Chart + stats: use fetched JSON whenever we have it (even in fallback mode)
  const citationData   = hasData ? liveData!.citationChart : staticCitationData;
  const stats          = hasData ? liveData!.stats         : null;
  const lastUpdated    = hasData ? formatUpdated(liveData!.lastUpdated) : null;

  // ── Metrics ─────────────────────────────────────────────────────────────────
  const totalCitations = stats?.totalCitations ?? '—';
  const hIndex         = stats?.hIndex         ?? '—';
  const i10Index       = stats?.i10Index       ?? '—';
  // Publications count: prefer stats, then actual list length
  const totalPapers    = stats?.totalPapers    ?? publications.length;

  // ── Tags ────────────────────────────────────────────────────────────────────
  const tagsList = getAllTags(publications);

  // ── Copy BibTeX ─────────────────────────────────────────────────────────────
  const handleCopyBib = (pubId: string, bibtex?: string) => {
    if (!bibtex) return;
    navigator.clipboard.writeText(bibtex);
    setCopiedPub(pubId);
    setTimeout(() => setCopiedPub(null), 1800);
  };

  // ── Filter ──────────────────────────────────────────────────────────────────
  const filteredPubs = publications.filter((pub: Publication) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      pub.title.toLowerCase().includes(q) ||
      pub.authors.toLowerCase().includes(q) ||
      pub.venue.toLowerCase().includes(q);
    const matchesTag = selectedTag === 'All' || pub.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <section id="publications" className="py-20 border-b border-gray-100 px-6 md:px-16 max-w-[1200px] mx-auto">

      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-gray-100 pb-4">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary">Publications</h2>
          <p className="font-sans text-xs text-gray-400 uppercase tracking-wider font-semibold mt-2">
            Academic papers, journal articles, and conference proceedings
          </p>
        </div>
        {/* Live / Fallback badge */}
        <div className="mt-4 md:mt-0 flex items-center gap-2">
          {fetchStatus === 'loading' && (
            <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase text-gray-400 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded">
              <RefreshCw className="w-3 h-3 animate-spin" /> Syncing…
            </span>
          )}
          {fetchStatus === 'live' && (
            <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
              Live · {lastUpdated}
            </span>
          )}
          {fetchStatus === 'fallback' && (
            <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded">
              Static Data
            </span>
          )}
          <a
            href="https://scholar.google.com/citations?user=0BpWFwMAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[10px] font-mono font-bold uppercase text-indigo-600 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded hover:bg-indigo-100 transition-colors"
          >
            <ExternalLink className="w-3 h-3" /> Google Scholar
          </a>
        </div>
      </div>

      {/* Citations Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">

        {/* Left: Citation Area Chart */}
        <div className="lg:col-span-8 bg-white border border-gray-200/60 p-6 rounded-lg shadow-xs">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-base font-bold text-primary flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-indigo-500" />
              Academic Citations Over Time
            </h3>
            {isLive && (
              <span className="text-[10px] font-mono font-bold uppercase text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
                Via OpenAlex
              </span>
            )}
          </div>

          <div className="h-[200px] w-full font-mono text-xs select-none">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={citationData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCitations" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#002045" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#002045" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f4f6" />
                <XAxis dataKey="year" tickLine={false} axisLine={false} stroke="#9ca3af" />
                <YAxis tickLine={false} axisLine={false} stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#181c1e', borderRadius: '4px', border: 'none',
                    color: '#f3f4f6', fontFamily: 'monospace', fontSize: '11px'
                  }}
                  itemStyle={{ color: '#adc7f7' }}
                  labelStyle={{ color: '#9ca3af', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="citations" stroke="#002045" strokeWidth={2}
                  fillOpacity={1} fill="url(#colorCitations)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Metric Cards */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-4">
          {[
            { icon: Quote,     label: 'Total Citations', value: totalCitations },
            { icon: BookOpen,  label: 'h-index',         value: hIndex },
            { icon: FileText,  label: 'i10-index',       value: i10Index },
            { icon: BarChart2, label: 'Publications',    value: totalPapers },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-white border border-gray-200/60 p-5 rounded-lg flex flex-col justify-center items-center text-center">
              <Icon className="w-5 h-5 text-indigo-400 mb-2 stroke-1" />
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400">{label}</span>
              <motion.span
                key={String(value)}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-mono text-3xl font-bold text-primary mt-1"
              >
                {value}
              </motion.span>
            </div>
          ))}
        </div>
      </div>

      {/* Search & Tag Filter */}
      <div className="space-y-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, author, or venue…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm bg-gray-50 focus:bg-white transition-colors font-sans"
            />
          </div>
          <div className="grid grid-flow-col grid-rows-2 gap-1.5 overflow-x-auto pb-2 shrink-0 font-sans text-xs font-semibold max-w-full">
            {tagsList.map(t => (
              <button
                key={t}
                onClick={() => setSelectedTag(t)}
                className={`px-3 py-1.5 rounded-sm whitespace-nowrap transition-all ${
                  selectedTag === t ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs font-sans text-gray-400">
          Showing <span className="font-bold text-gray-700">{filteredPubs.length}</span> of <span className="font-bold text-gray-700">{publications.length}</span> publications
        </p>
      </div>

      {/* Publications List */}
      <div className="space-y-6">
        {filteredPubs.length === 0 ? (
          <div className="py-12 bg-white rounded-lg border border-gray-200/60 text-center text-gray-400 font-sans">
            <Filter className="w-12 h-12 stroke-1 mx-auto mb-2.5" />
            <p className="text-sm font-semibold">No publications match your criteria</p>
            <p className="text-xs text-gray-500 mt-0.5">Try searching for other terms or resetting filters.</p>
          </div>
        ) : (
          filteredPubs.map((pub: Publication, index: number) => (
            <motion.div
              key={pub.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: Math.min(index * 0.04, 0.3) }}
              className="bg-white border border-gray-200/60 p-6 sm:p-8 rounded-lg shadow-xs hover:border-primary/30 hover:shadow-md transition-all duration-300 flex flex-col md:flex-row gap-6 items-start"
            >
              {/* Year badge (Desktop) */}
              <div className="hidden md:flex flex-col items-center pt-1 shrink-0">
                <div className="w-12 h-12 rounded bg-primary/5 flex items-center justify-center">
                  <FileText className="text-primary w-6 h-6 stroke-[1.5]" />
                </div>
                <span className="font-mono text-[10px] font-bold text-gray-400 mt-2">{pub.year}</span>
              </div>

              {/* Content */}
              <div className="flex-grow space-y-3">
                <h3 className="font-display text-xl font-semibold text-gray-900 tracking-tight leading-snug">
                  {pub.title}
                </h3>

                <p className="font-sans text-sm text-primary font-semibold">
                  {pub.authors}
                </p>

                <p className="font-sans text-sm text-gray-500 font-medium">
                  <span className="font-semibold text-gray-800 italic">{pub.venue}</span>
                  <span className="mx-1 text-gray-300">·</span>
                  <span>{pub.year}</span>
                  {(pub as any).citedByCount !== undefined && (pub as any).citedByCount > 0 && (
                    <>
                      <span className="mx-1 text-gray-300">·</span>
                      <span className="text-indigo-600 font-bold">{(pub as any).citedByCount} cited</span>
                    </>
                  )}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {pub.tags.map((tag, i) => (
                    <span key={i} className="bg-gray-50 border border-gray-200 text-gray-600 font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Abstract (expandable) */}
                <AnimatePresence>
                  {expandedPub === pub.id && pub.abstract && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden bg-gray-50 rounded-md p-5 border border-gray-200 text-xs text-gray-600 font-sans leading-relaxed mt-4"
                    >
                      <span className="font-bold text-gray-800 uppercase tracking-widest text-[9px] block mb-2">Abstract</span>
                      <p>{pub.abstract}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100 mt-4 text-xs font-semibold font-sans">
                  {pub.abstract && (
                    <button
                      onClick={() => setExpandedPub(expandedPub === pub.id ? null : pub.id)}
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      {expandedPub === pub.id ? 'Hide Abstract' : 'Read Abstract'}
                    </button>
                  )}

                  {pub.bibtex && (
                    <button
                      onClick={() => handleCopyBib(pub.id, pub.bibtex)}
                      className="text-gray-500 hover:text-primary transition-colors flex items-center gap-1"
                    >
                      {copiedPub === pub.id ? (
                        <><Check className="w-3.5 h-3.5 text-emerald-500" /><span className="text-emerald-500">BibTeX Copied!</span></>
                      ) : (
                        <><Copy className="w-3.5 h-3.5" /><span>Copy BibTeX</span></>
                      )}
                    </button>
                  )}

                  {pub.doi && (
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 font-mono text-[10px] font-bold uppercase flex items-center gap-1 hover:text-indigo-600 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" /> DOI
                    </a>
                  )}

                  {(pub as any).openAlexId && (
                    <a
                      href={`https://openalex.org/works/${(pub as any).openAlexId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 font-mono text-[10px] font-bold uppercase flex items-center gap-1 hover:text-indigo-600 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" /> OpenAlex
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
}
