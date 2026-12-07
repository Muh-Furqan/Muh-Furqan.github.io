import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Plus,
  Edit2,
  Trash2,
  Save,
  RefreshCw,
  BookOpen,
  FolderGit2,
  GraduationCap,
  Sparkles,
  UserCheck,
  CheckCircle,
  AlertCircle,
  Search,
  Layout,
  Image as ImageIcon,
  Eye,
  LogOut,
  Wrench,
  FileText,
  Layers,
  ArrowLeft
} from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Publication, ResearchProject, TimelineEvent, SkillCategory } from '../types';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  isStandalonePage?: boolean;
}

export default function AdminModal({ isOpen, onClose, isStandalonePage = false }: AdminModalProps) {
  const {
    hero,
    cvData,
    publications,
    projects,
    timeline,
    skills,
    biography,
    logoutAdmin,
    updateHeroData,
    updateCVData,
    updateBiographyData,
    addPublication,
    updatePublication,
    deletePublication,
    addProject,
    updateProject,
    deleteProject,
    addTimelineEvent,
    updateTimelineEvent,
    deleteTimelineEvent,
    addSkillCategory,
    updateSkillCategory,
    deleteSkillCategory,
    triggerScholarSync
  } = usePortfolioData();

  const [activeTab, setActiveTab] = useState<'hero' | 'biography' | 'skills' | 'cv' | 'publications' | 'projects' | 'timeline' | 'sync'>('hero');
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const showNotify = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3500);
  };

  // ── Hero Form State ───────────────────────────────────────────────────────
  const [heroForm, setHeroForm] = useState({
    name: hero?.name || 'Muhammad Furqan Rasyid',
    greeting: hero?.greeting || "Hi, I'm",
    affiliation: hero?.affiliation || '',
    title: hero?.title || '',
    description: hero?.description || ''
  });

  useEffect(() => {
    if (hero) {
      setHeroForm({
        name: hero.name || 'Muhammad Furqan Rasyid',
        greeting: hero.greeting || "Hi, I'm",
        affiliation: hero.affiliation || '',
        title: hero.title || '',
        description: hero.description || ''
      });
    }
  }, [hero]);

  const handleSaveHero = async () => {
    await updateHeroData(heroForm);
    showNotify('Hero Banner content saved successfully!');
  };

  // ── Biography Form State ──────────────────────────────────────────────────
  const [bioForm, setBioForm] = useState({
    short: biography?.short || '',
    detailed: biography?.detailed || '',
    methodology: biography?.methodology || '',
    status: biography?.status || '',
    profileImage: biography?.profileImage || './profile.jpg',
    whatIDo: biography?.whatIDo || []
  });

  useEffect(() => {
    if (biography) {
      setBioForm({
        short: biography.short || '',
        detailed: biography.detailed || '',
        methodology: biography.methodology || '',
        status: biography.status || '',
        profileImage: biography.profileImage || './profile.jpg',
        whatIDo: biography.whatIDo || []
      });
    }
  }, [biography]);

  const handleSaveBio = async () => {
    await updateBiographyData(bioForm);
    showNotify('Biography, Photo & Focus Cards saved successfully!');
  };

  const handleAddWhatIDo = () => {
    setBioForm({
      ...bioForm,
      whatIDo: [...bioForm.whatIDo, { title: 'New Focus Area', description: 'Description of research focus...' }]
    });
  };

  const handleUpdateWhatIDo = (index: number, field: 'title' | 'description', val: string) => {
    const updated = [...bioForm.whatIDo];
    updated[index] = { ...updated[index], [field]: val };
    setBioForm({ ...bioForm, whatIDo: updated });
  };

  const handleDeleteWhatIDo = (index: number) => {
    setBioForm({
      ...bioForm,
      whatIDo: bioForm.whatIDo.filter((_, idx) => idx !== index)
    });
  };

  // ── CV Data Form State ─────────────────────────────────────────────────────
  const [cvForm, setCvForm] = useState({
    email: cvData?.email || '',
    github: cvData?.github || '',
    location: cvData?.location || '',
    role: cvData?.role || '',
    summary: cvData?.summary || ''
  });

  useEffect(() => {
    if (cvData) {
      setCvForm({
        email: cvData.email || '',
        github: cvData.github || '',
        location: cvData.location || '',
        role: cvData.role || '',
        summary: cvData.summary || ''
      });
    }
  }, [cvData]);

  const handleSaveCV = async () => {
    await updateCVData(cvForm);
    showNotify('Academic CV information saved successfully!');
  };

  // ── Skills & Expertise Category Modal State ────────────────────────────────
  const [editingSkillCat, setEditingSkillCat] = useState<SkillCategory | null>(null);
  const [isSkillCatFormOpen, setIsSkillCatFormOpen] = useState(false);
  const [skillCatForm, setSkillCatForm] = useState<SkillCategory>({
    id: '',
    title: '',
    skills: []
  });

  const handleOpenSkillCatForm = (cat?: SkillCategory) => {
    if (cat) {
      setEditingSkillCat(cat);
      setSkillCatForm(JSON.parse(JSON.stringify(cat)));
    } else {
      setEditingSkillCat(null);
      setSkillCatForm({
        id: `skill-cat-${Date.now()}`,
        title: 'New Skill Category',
        skills: [{ name: 'Skill Name', level: 'Advanced', description: 'Skill description...' }]
      });
    }
    setIsSkillCatFormOpen(true);
  };

  const handleAddSkillToCat = () => {
    setSkillCatForm({
      ...skillCatForm,
      skills: [
        ...skillCatForm.skills,
        { name: '', level: 'Advanced', description: '' }
      ]
    });
  };

  const handleUpdateSkillInCat = (index: number, field: string, val: string) => {
    const updated = [...skillCatForm.skills];
    updated[index] = { ...updated[index], [field]: val };
    setSkillCatForm({ ...skillCatForm, skills: updated });
  };

  const handleDeleteSkillInCat = (index: number) => {
    setSkillCatForm({
      ...skillCatForm,
      skills: skillCatForm.skills.filter((_, idx) => idx !== index)
    });
  };

  const handleSaveSkillCat = async () => {
    if (!skillCatForm.title) {
      showNotify('Please enter Category Title.', 'error');
      return;
    }
    if (editingSkillCat) {
      await updateSkillCategory(editingSkillCat.id, skillCatForm);
      showNotify('Skill category and skills updated!');
    } else {
      await addSkillCategory(skillCatForm);
      showNotify('New skill category added!');
    }
    setIsSkillCatFormOpen(false);
  };

  const handleDeleteSkillCat = async (id: string, title: string) => {
    if (window.confirm(`Delete skill category "${title}"?`)) {
      await deleteSkillCategory(id);
      showNotify('Skill category deleted.');
    }
  };

  // ── Publications Form State ────────────────────────────────────────────────
  const [pubSearch, setPubSearch] = useState('');
  const [editingPub, setEditingPub] = useState<Publication | null>(null);
  const [isPubFormOpen, setIsPubFormOpen] = useState(false);
  const [pubForm, setPubForm] = useState<Partial<Publication>>({
    title: '',
    authors: '',
    venue: '',
    year: new Date().getFullYear(),
    tags: [],
    bibtex: '',
    abstract: '',
    doi: '',
    citedByCount: 0
  });

  const handleOpenPubForm = (pub?: Publication) => {
    if (pub) {
      setEditingPub(pub);
      setPubForm({ ...pub });
    } else {
      setEditingPub(null);
      setPubForm({
        title: '',
        authors: 'Rasyid, MF',
        venue: '',
        year: new Date().getFullYear(),
        tags: ['HCI'],
        bibtex: '',
        abstract: '',
        doi: '',
        citedByCount: 0
      });
    }
    setIsPubFormOpen(true);
  };

  const handleSavePub = async () => {
    if (!pubForm.title || !pubForm.venue) {
      showNotify('Please enter at least Title and Venue.', 'error');
      return;
    }
    const tagsArray = typeof pubForm.tags === 'string'
      ? (pubForm.tags as string).split(',').map(t => t.trim()).filter(Boolean)
      : (pubForm.tags || []);

    const payload = { ...pubForm, tags: tagsArray };

    if (editingPub) {
      await updatePublication(editingPub.id, payload);
      showNotify('Publication updated successfully!');
    } else {
      await addPublication(payload);
      showNotify('New publication added successfully!');
    }
    setIsPubFormOpen(false);
  };

  const handleDeletePub = async (id: string, title: string) => {
    if (window.confirm(`Delete "${title}"?`)) {
      await deletePublication(id);
      showNotify('Publication deleted.');
    }
  };

  // ── Research Projects Form State ───────────────────────────────────────────
  const [editingProj, setEditingProj] = useState<ResearchProject | null>(null);
  const [isProjFormOpen, setIsProjFormOpen] = useState(false);
  const [projForm, setProjForm] = useState<ResearchProject>({
    id: '',
    title: '',
    category: '',
    description: '',
    highlights: []
  });

  const handleOpenProjForm = (proj?: ResearchProject) => {
    if (proj) {
      setEditingProj(proj);
      setProjForm(JSON.parse(JSON.stringify(proj)));
    } else {
      setEditingProj(null);
      setProjForm({
        id: `proj-${Date.now()}`,
        title: '',
        category: 'System Design',
        description: '',
        highlights: [{ version: 'Version 1.0', description: 'System implementation details...' }]
      });
    }
    setIsProjFormOpen(true);
  };

  const handleAddHighlightToProj = () => {
    setProjForm({
      ...projForm,
      highlights: [...(projForm.highlights || []), { version: '', description: '' }]
    });
  };

  const handleUpdateHighlightInProj = (index: number, field: 'version' | 'description', val: string) => {
    const updated = [...(projForm.highlights || [])];
    updated[index] = { ...updated[index], [field]: val };
    setProjForm({ ...projForm, highlights: updated });
  };

  const handleDeleteHighlightInProj = (index: number) => {
    setProjForm({
      ...projForm,
      highlights: (projForm.highlights || []).filter((_, idx) => idx !== index)
    });
  };

  const handleSaveProj = async () => {
    if (!projForm.title || !projForm.description) {
      showNotify('Please enter Title and Description.', 'error');
      return;
    }
    if (editingProj) {
      await updateProject(editingProj.id, projForm);
      showNotify('Project updated successfully!');
    } else {
      await addProject(projForm);
      showNotify('New project added successfully!');
    }
    setIsProjFormOpen(false);
  };

  const handleDeleteProj = async (id: string, title: string) => {
    if (window.confirm(`Delete project "${title}"?`)) {
      await deleteProject(id);
      showNotify('Project deleted.');
    }
  };

  // ── Timeline Form State ────────────────────────────────────────────────────
  const [editingTime, setEditingTime] = useState<TimelineEvent | null>(null);
  const [isTimeFormOpen, setIsTimeFormOpen] = useState(false);
  const [timeForm, setTimeForm] = useState<Partial<TimelineEvent>>({
    year: '',
    title: '',
    institution: '',
    description: '',
    iconType: 'education'
  });

  const handleOpenTimeForm = (time?: TimelineEvent) => {
    if (time) {
      setEditingTime(time);
      setTimeForm({ ...time });
    } else {
      setEditingTime(null);
      setTimeForm({ year: '2025', title: '', institution: '', description: '', iconType: 'education' });
    }
    setIsTimeFormOpen(true);
  };

  const handleSaveTime = async () => {
    if (!timeForm.title || !timeForm.year) {
      showNotify('Please enter Year and Title.', 'error');
      return;
    }
    if (editingTime) {
      await updateTimelineEvent(editingTime.id, timeForm);
      showNotify('Timeline event updated!');
    } else {
      await addTimelineEvent(timeForm);
      showNotify('Timeline event added!');
    }
    setIsTimeFormOpen(false);
  };

  const handleDeleteTime = async (id: string, title: string) => {
    if (window.confirm(`Delete event "${title}"?`)) {
      await deleteTimelineEvent(id);
      showNotify('Timeline event deleted.');
    }
  };

  // ── OpenAlex Sync State ───────────────────────────────────────────────────
  const [syncing, setSyncing] = useState(false);
  const [syncLog, setSyncLog] = useState('');

  const handleSyncScholar = async () => {
    setSyncing(true);
    setSyncLog('Starting OpenAlex live sync via python backend...');
    const result = await triggerScholarSync();
    setSyncing(false);
    if (result.success) {
      setSyncLog(result.stdout || 'Sync completed successfully! Fresh publication data loaded.');
      showNotify('Scholar data synced with OpenAlex!');
    } else {
      setSyncLog(`Error: ${result.message || 'Failed to sync'}`);
      showNotify('Sync failed. Check logs.', 'error');
    }
  };

  if (!isOpen) return null;

  const filteredPubs = publications.filter(p =>
    p.title.toLowerCase().includes(pubSearch.toLowerCase()) ||
    p.venue.toLowerCase().includes(pubSearch.toLowerCase()) ||
    p.authors.toLowerCase().includes(pubSearch.toLowerCase())
  );

  return (
    <div className={isStandalonePage ? "w-full min-h-screen bg-gray-900 text-gray-900 flex flex-col font-sans" : "fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={isStandalonePage ? "w-full flex-1 flex flex-col bg-gray-50" : "bg-white rounded-2xl shadow-2xl w-full max-w-7xl h-[94vh] flex flex-col overflow-hidden border border-gray-200"}
      >
        {/* Top Header Bar */}
        <header className="bg-[#111827] text-white px-6 py-4 flex flex-wrap justify-between items-center shrink-0 border-b border-gray-800 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/20 text-indigo-400 border border-primary/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold font-display tracking-tight text-white">
                  Portfolio Admin &amp; Content Management System
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 text-xs font-mono font-semibold px-3 py-0.5 rounded-full border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Editor
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Full-page editing for Hero, Biography, Skills, CV, Publications, Projects, and Timeline
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={logoutAdmin}
              className="bg-red-500/20 text-red-300 hover:bg-red-600 hover:text-white border border-red-500/40 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm"
              title="Logout and lock portal"
            >
              <LogOut className="w-4 h-4" /> Log Out
            </button>
            <button
              onClick={onClose}
              className="bg-gray-800 hover:bg-gray-700 text-gray-200 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-gray-700"
              title="Exit Dashboard"
            >
              <ArrowLeft className="w-4 h-4" /> Exit to Website
            </button>
          </div>
        </header>

        {/* Notifications Bar */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className={`px-6 py-3 text-sm font-semibold flex items-center gap-2 shadow-inner ${
                notification.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
              }`}
            >
              {notification.type === 'success' ? <CheckCircle className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
              {notification.message}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Tabs Bar */}
        <nav className="bg-white border-b border-gray-200 flex overflow-x-auto shrink-0 px-6 pt-2 gap-2 scrollbar-none shadow-xs">
          <button
            onClick={() => setActiveTab('hero')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'hero' ? 'bg-gray-50 text-primary border-b-2 border-primary shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/70'
            }`}
          >
            <Layout className="w-4 h-4 text-indigo-500" />
            1. Hero Banner
          </button>
          <button
            onClick={() => setActiveTab('biography')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'biography' ? 'bg-gray-50 text-primary border-b-2 border-primary shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/70'
            }`}
          >
            <UserCheck className="w-4 h-4 text-emerald-500" />
            2. Biography, Photo &amp; Focus
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'skills' ? 'bg-gray-50 text-primary border-b-2 border-primary shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/70'
            }`}
          >
            <Wrench className="w-4 h-4 text-amber-500" />
            3. Skills &amp; Competencies ({skills.length})
          </button>
          <button
            onClick={() => setActiveTab('cv')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'cv' ? 'bg-gray-50 text-primary border-b-2 border-primary shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/70'
            }`}
          >
            <FileText className="w-4 h-4 text-blue-500" />
            4. Academic CV Data
          </button>
          <button
            onClick={() => setActiveTab('publications')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'publications' ? 'bg-gray-50 text-primary border-b-2 border-primary shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/70'
            }`}
          >
            <BookOpen className="w-4 h-4 text-purple-500" />
            5. Publications ({publications.length})
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'projects' ? 'bg-gray-50 text-primary border-b-2 border-primary shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/70'
            }`}
          >
            <FolderGit2 className="w-4 h-4 text-teal-500" />
            6. Research ({projects.length})
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'timeline' ? 'bg-gray-50 text-primary border-b-2 border-primary shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/70'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-rose-500" />
            7. Timeline ({timeline.length})
          </button>
          <button
            onClick={() => setActiveTab('sync')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'sync' ? 'bg-gray-50 text-primary border-b-2 border-primary shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/70'
            }`}
          >
            <RefreshCw className="w-4 h-4 text-sky-500" />
            8. OpenAlex Sync
          </button>
        </nav>

        {/* Spacious Main Editor Area */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[#f8fafc]">
          <div className="max-w-6xl mx-auto space-y-8">

            {/* ────────────────── 1. HERO TAB ────────────────── */}
            {activeTab === 'hero' && (
              <div className="space-y-6">
                {/* Live Info Preview Box */}
                <div className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-wider">
                    <Eye className="w-4 h-4" /> Current Active Hero Banner Preview
                  </div>
                  <div className="bg-gradient-to-br from-gray-50 to-indigo-50/30 p-5 rounded-xl border border-gray-200/80 space-y-2">
                    <span className="text-xs font-bold text-gray-500 tracking-widest uppercase">
                      {hero?.affiliation || 'No Affiliation Set'}
                    </span>
                    <div className="text-lg font-bold text-indigo-600">
                      {hero?.greeting || "Hi, I'm"} <span className="text-primary">{hero?.name || 'Muhammad Furqan Rasyid'}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-primary font-display">
                      {hero?.title || 'No Role Title Set'}
                    </h2>
                    <p className="text-sm text-gray-700 leading-relaxed font-normal">
                      "{hero?.description || 'No Description Set'}"
                    </p>
                  </div>
                </div>

                {/* Edit Form */}
                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
                  <div className="border-b border-gray-100 pb-4">
                    <h2 className="text-lg font-bold text-gray-900 font-display">Edit Hero Section Information</h2>
                    <p className="text-sm text-gray-500 mt-1">Configure your full name, greeting tag, main introduction headline, and institution tag at the top of your portfolio.</p>
                  </div>

                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Full Researcher Name</label>
                        <input
                          type="text"
                          value={heroForm.name}
                          onChange={e => setHeroForm({ ...heroForm, name: e.target.value })}
                          placeholder="Muhammad Furqan Rasyid"
                          className="w-full p-3.5 text-base font-bold text-gray-900 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white shadow-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Greeting Prefix</label>
                        <input
                          type="text"
                          value={heroForm.greeting}
                          onChange={e => setHeroForm({ ...heroForm, greeting: e.target.value })}
                          placeholder="Hi, I'm"
                          className="w-full p-3.5 text-sm font-semibold text-gray-800 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white shadow-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Affiliation Subtitle Tag</label>
                      <input
                        type="text"
                        value={heroForm.affiliation}
                        onChange={e => setHeroForm({ ...heroForm, affiliation: e.target.value })}
                        placeholder="Nara Institute of Science and Technology (NAIST)"
                        className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white font-medium shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Main Heading / Role Title</label>
                      <input
                        type="text"
                        value={heroForm.title}
                        onChange={e => setHeroForm({ ...heroForm, title: e.target.value })}
                        placeholder="Doctor of Engineering | HCI & Intelligent Systems Researcher"
                        className="w-full p-3.5 text-base font-bold text-gray-900 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Core Research Scope Introduction Paragraph</label>
                      <textarea
                        rows={5}
                        value={heroForm.description}
                        onChange={e => setHeroForm({ ...heroForm, description: e.target.value })}
                        placeholder="Researching Human-Computer Interaction, Digital Well-being..."
                        className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white leading-relaxed shadow-xs"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-gray-100">
                    <button
                      onClick={handleSaveHero}
                      className="bg-primary hover:bg-primary/95 text-white text-sm font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-md transition-all cursor-pointer active:scale-[0.99]"
                    >
                      <Save className="w-4 h-4" /> Save Hero Section
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ────────────────── 2. BIOGRAPHY & PHOTO TAB ────────────────── */}
            {activeTab === 'biography' && (
              <div className="space-y-6">
                {/* Live Preview Box */}
                <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider">
                    <Eye className="w-4 h-4" /> Current Active Biography &amp; Photo Preview
                  </div>
                  <div className="bg-gradient-to-br from-gray-50 to-emerald-50/30 p-5 rounded-xl border border-gray-200/80 flex flex-col sm:flex-row items-start gap-6">
                    <div className="w-28 h-36 rounded-xl overflow-hidden border border-gray-200 shrink-0 bg-gray-100 shadow-sm">
                      <img
                        src={biography?.profileImage || './profile.jpg'}
                        alt="Current Live Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-2 flex-1 text-sm">
                      <div className="inline-block bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full text-xs border border-emerald-200">
                        {biography?.status || 'No Status Set'}
                      </div>
                      <h3 className="font-bold text-gray-900 text-base leading-snug">
                        "{biography?.short || 'No Short Intro Set'}"
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        {biography?.detailed || 'No Detailed Bio Set'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Edit Form */}
                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
                  <div className="border-b border-gray-100 pb-4">
                    <h2 className="text-lg font-bold text-gray-900 font-display">Edit Biography &amp; Profile Picture</h2>
                    <p className="text-sm text-gray-500 mt-1">Configure your bio introduction, overview, methodology, and profile photo source link.</p>
                  </div>

                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                          <ImageIcon className="w-4 h-4 text-emerald-600" /> Profile Photo Path / Web URL
                        </label>
                        <input
                          type="text"
                          value={bioForm.profileImage}
                          onChange={e => setBioForm({ ...bioForm, profileImage: e.target.value })}
                          placeholder="./profile.jpg"
                          className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-mono shadow-xs"
                        />
                        <p className="text-xs text-gray-400 mt-1.5">Enter <code className="bg-gray-100 px-1 py-0.5 rounded font-mono">./profile.jpg</code> for local file or paste any image URL.</p>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Availability / Status Badge</label>
                        <input
                          type="text"
                          value={bioForm.status}
                          onChange={e => setBioForm({ ...bioForm, status: e.target.value })}
                          placeholder="Available for research collaborations & academic exchange"
                          className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-xs font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Short Introduction Paragraph</label>
                      <textarea
                        rows={3}
                        value={bioForm.short}
                        onChange={e => setBioForm({ ...bioForm, short: e.target.value })}
                        placeholder="Hi, I'm Furqan. I am a researcher specializing in..."
                        className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 leading-relaxed shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Detailed Research Overview</label>
                      <textarea
                        rows={4}
                        value={bioForm.detailed}
                        onChange={e => setBioForm({ ...bioForm, detailed: e.target.value })}
                        className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 leading-relaxed shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Methodology &amp; Statement</label>
                      <textarea
                        rows={3}
                        value={bioForm.methodology}
                        onChange={e => setBioForm({ ...bioForm, methodology: e.target.value })}
                        className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 leading-relaxed shadow-xs"
                      />
                    </div>

                    {/* What I Do Focus Cards Sub-Section */}
                    <div className="pt-4 border-t border-gray-100 space-y-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="text-sm font-bold text-gray-900">"What I Do" Research Focus Cards ({bioForm.whatIDo?.length || 0})</h3>
                          <p className="text-xs text-gray-500">The 3 focus cards shown under the About section.</p>
                        </div>
                        <button
                          type="button"
                          onClick={handleAddWhatIDo}
                          className="text-xs bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Focus Card
                        </button>
                      </div>

                      <div className="space-y-3">
                        {bioForm.whatIDo?.map((item, idx) => (
                          <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row gap-3 items-start">
                            <div className="flex-1 space-y-2 w-full">
                              <input
                                type="text"
                                value={item.title}
                                onChange={e => handleUpdateWhatIDo(idx, 'title', e.target.value)}
                                placeholder="Focus Title (e.g. HCI & System Design)"
                                className="w-full p-2.5 text-sm font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white"
                              />
                              <textarea
                                rows={2}
                                value={item.description}
                                onChange={e => handleUpdateWhatIDo(idx, 'description', e.target.value)}
                                placeholder="Focus Description..."
                                className="w-full p-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteWhatIDo(idx)}
                              className="text-red-500 hover:text-red-700 p-2 rounded hover:bg-red-50 cursor-pointer"
                              title="Delete Card"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-gray-100">
                    <button
                      onClick={handleSaveBio}
                      className="bg-primary hover:bg-primary/95 text-white text-sm font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-md transition-all cursor-pointer active:scale-[0.99]"
                    >
                      <Save className="w-4 h-4" /> Save Biography &amp; Photo
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ────────────────── 3. SKILLS & EXPERTISE TAB ────────────────── */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 font-display">Skills &amp; Technical Competencies ({skills.length} Categories)</h2>
                    <p className="text-sm text-gray-500 mt-1">Manage categories and detailed skill proficiency levels displayed on your portfolio.</p>
                  </div>
                  <button
                    onClick={() => handleOpenSkillCatForm()}
                    className="bg-primary hover:bg-primary/95 text-white text-sm font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Add Skill Category
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {skills.map(cat => (
                    <div key={cat.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                      <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 rounded-lg bg-amber-50 text-amber-600 border border-amber-200">
                            <Wrench className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-gray-900">{cat.title}</h3>
                            <span className="text-xs text-gray-400">{cat.skills?.length || 0} skills in category</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenSkillCatForm(cat)}
                            className="px-3 py-1.5 text-gray-700 hover:text-primary hover:bg-gray-100 rounded-lg border border-gray-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" /> Edit Category &amp; Skills
                          </button>
                          <button
                            onClick={() => handleDeleteSkillCat(cat.id, cat.title)}
                            className="px-3 py-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg border border-red-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {cat.skills?.map((skill, idx) => (
                          <div key={idx} className="bg-gray-50/80 p-4 rounded-xl border border-gray-200/70 space-y-1.5">
                            <div className="flex justify-between items-center">
                              <span className="font-bold text-sm text-gray-900">{skill.name}</span>
                              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                                skill.level === 'Advanced' ? 'bg-indigo-100 text-indigo-700' :
                                skill.level === 'Intermediate' ? 'bg-amber-100 text-amber-700' : 'bg-gray-200 text-gray-700'
                              }`}>
                                {skill.level}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 leading-relaxed">{skill.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ────────────────── 4. ACADEMIC CV TAB ────────────────── */}
            {activeTab === 'cv' && (
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <h2 className="text-lg font-bold text-gray-900 font-display">Academic Curriculum Vitae (CV) Information</h2>
                  <p className="text-sm text-gray-500 mt-1">Configure the contact coordinates and professional summary rendered on your downloadable CV modal.</p>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        value={cvForm.email}
                        onChange={e => setCvForm({ ...cvForm, email: e.target.value })}
                        placeholder="muhammadfurqan218@gmail.com"
                        className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-mono shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">GitHub Profile Handle / URL</label>
                      <input
                        type="text"
                        value={cvForm.github}
                        onChange={e => setCvForm({ ...cvForm, github: e.target.value })}
                        placeholder="github.com/Muh-Furqan"
                        className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-mono shadow-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Location / University Affiliation</label>
                      <input
                        type="text"
                        value={cvForm.location}
                        onChange={e => setCvForm({ ...cvForm, location: e.target.value })}
                        placeholder="NAIST, Nara, Japan"
                        className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Academic Role Title</label>
                      <input
                        type="text"
                        value={cvForm.role}
                        onChange={e => setCvForm({ ...cvForm, role: e.target.value })}
                        placeholder="HCI & Intelligent UI Researcher"
                        className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">CV Professional Summary Statement</label>
                    <textarea
                      rows={5}
                      value={cvForm.summary}
                      onChange={e => setCvForm({ ...cvForm, summary: e.target.value })}
                      className="w-full p-3.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 leading-relaxed shadow-xs"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-100">
                  <button
                    onClick={handleSaveCV}
                    className="bg-primary hover:bg-primary/95 text-white text-sm font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-md transition-all cursor-pointer active:scale-[0.99]"
                  >
                    <Save className="w-4 h-4" /> Save Academic CV Data
                  </button>
                </div>
              </div>
            )}

            {/* ────────────────── 5. PUBLICATIONS TAB ────────────────── */}
            {activeTab === 'publications' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search publications by title, venue, authors..."
                      value={pubSearch}
                      onChange={e => setPubSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-xs"
                    />
                  </div>
                  <button
                    onClick={() => handleOpenPubForm()}
                    className="bg-primary hover:bg-primary/95 text-white text-sm font-bold px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Add Publication
                  </button>
                </div>

                <div className="space-y-4">
                  {filteredPubs.map(pub => (
                    <div key={pub.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between gap-5 hover:border-gray-300 transition-colors">
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-0.5 rounded-full">{pub.year}</span>
                          {pub.citedByCount !== undefined && (
                            <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-200">
                              {pub.citedByCount} Citations
                            </span>
                          )}
                          <h4 className="text-base font-bold text-gray-900 leading-snug">{pub.title}</h4>
                        </div>
                        <p className="text-sm text-gray-600 font-medium">{pub.authors}</p>
                        <p className="text-xs text-gray-500 italic">{pub.venue}</p>
                        {pub.doi && <p className="text-xs text-indigo-600 font-mono">DOI: {pub.doi}</p>}
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {pub.tags?.map((t, idx) => (
                            <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2.5 py-0.5 rounded-md font-mono">{t}</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex md:flex-col justify-end gap-2 shrink-0">
                        <button
                          onClick={() => handleOpenPubForm(pub)}
                          className="px-3.5 py-2 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl border border-gray-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          onClick={() => handleDeletePub(pub.id, pub.title)}
                          className="px-3.5 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl border border-red-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ────────────────── 6. RESEARCH PROJECTS TAB ────────────────── */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 font-display">Research Projects &amp; Systems ({projects.length})</h2>
                    <p className="text-sm text-gray-500 mt-1">Manage featured systems (e.g. EyeWise), methodologies, and version highlights.</p>
                  </div>
                  <button
                    onClick={() => handleOpenProjForm()}
                    className="bg-primary hover:bg-primary/95 text-white text-sm font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Project
                  </button>
                </div>

                <div className="space-y-4">
                  {projects.map(proj => (
                    <div key={proj.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between gap-5">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2.5">
                          <span className="bg-teal-50 text-teal-700 text-xs font-bold px-3 py-0.5 rounded-full border border-teal-200">{proj.category}</span>
                          <h3 className="text-base font-bold text-gray-900">{proj.title}</h3>
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{proj.description}</p>
                        {proj.highlights && proj.highlights.length > 0 && (
                          <div className="mt-3 space-y-2 bg-gray-50 p-4 rounded-xl border border-gray-200">
                            {proj.highlights.map((h, i) => (
                              <div key={i} className="text-xs text-gray-700">
                                <span className="font-bold text-primary">{h.version}:</span> {h.description}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex md:flex-col justify-end gap-2 shrink-0">
                        <button
                          onClick={() => handleOpenProjForm(proj)}
                          className="px-3.5 py-2 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl border border-gray-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProj(proj.id, proj.title)}
                          className="px-3.5 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl border border-red-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ────────────────── 7. TIMELINE TAB ────────────────── */}
            {activeTab === 'timeline' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 font-display">Academic &amp; Research Timeline ({timeline.length})</h2>
                    <p className="text-sm text-gray-500 mt-1">Manage education history, research appointments, and milestone achievements.</p>
                  </div>
                  <button
                    onClick={() => handleOpenTimeForm()}
                    className="bg-primary hover:bg-primary/95 text-white text-sm font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Timeline Event
                  </button>
                </div>

                <div className="space-y-4">
                  {timeline.map(item => (
                    <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between gap-5">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2.5">
                          <span className="bg-rose-50 text-rose-700 text-xs font-bold px-3 py-0.5 rounded-full border border-rose-200">{item.year}</span>
                          <span className="bg-gray-100 text-gray-600 text-[11px] font-semibold px-2 py-0.5 rounded uppercase">{item.iconType}</span>
                          <h3 className="text-base font-bold text-gray-900">{item.title}</h3>
                        </div>
                        <p className="text-sm font-semibold text-gray-700">{item.institution}</p>
                        <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
                      </div>
                      <div className="flex md:flex-col justify-end gap-2 shrink-0">
                        <button
                          onClick={() => handleOpenTimeForm(item)}
                          className="px-3.5 py-2 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl border border-gray-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTime(item.id, item.title)}
                          className="px-3.5 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl border border-red-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ────────────────── 8. OPENALEX SYNC TAB ────────────────── */}
            {activeTab === 'sync' && (
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 font-display">Automatic Scholar &amp; OpenAlex Live Synchronization</h2>
                    <p className="text-sm text-gray-500 mt-1">Executes the backend Python crawler <code className="bg-gray-100 px-1.5 py-0.5 rounded font-mono">scripts/update_scholar_data.py</code> to fetch fresh citation statistics and publications from OpenAlex.</p>
                  </div>
                  <button
                    onClick={handleSyncScholar}
                    disabled={syncing}
                    className="bg-primary hover:bg-primary/95 text-white text-sm font-bold px-6 py-3 rounded-xl flex items-center gap-2 disabled:opacity-50 transition-all shadow-md shrink-0 cursor-pointer"
                  >
                    <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
                    {syncing ? 'Syncing...' : 'Run Live OpenAlex Sync'}
                  </button>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-bold text-gray-700">Terminal &amp; Script Execution Logs</label>
                  <pre className="bg-gray-950 text-emerald-400 p-6 rounded-2xl text-xs font-mono overflow-x-auto min-h-[250px] max-h-[400px] border border-gray-800 leading-relaxed">
                    {syncLog || 'Ready. Click "Run Live OpenAlex Sync" to trigger data pipeline.'}
                  </pre>
                </div>
              </div>
            )}

          </div>
        </main>
      </motion.div>

      {/* ────────────────── SUB-MODAL: SKILL CATEGORY & SKILLS FORM ────────────────── */}
      {isSkillCatFormOpen && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-gray-200 max-h-[85vh] flex flex-col">
            <div className="bg-[#111827] text-white p-5 flex justify-between items-center shrink-0">
              <h3 className="text-base font-bold font-display">{editingSkillCat ? 'Edit Skill Category & Competencies' : 'Add New Skill Category'}</h3>
              <button onClick={() => setIsSkillCatFormOpen(false)} className="p-1 hover:bg-gray-800 rounded-lg cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-5 overflow-y-auto text-sm">
              <div>
                <label className="block font-bold text-gray-700 mb-2">Category Title *</label>
                <input
                  type="text"
                  value={skillCatForm.title || ''}
                  onChange={e => setSkillCatForm({ ...skillCatForm, title: e.target.value })}
                  placeholder="e.g. Research Focus / Technical Proficiency"
                  className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold"
                />
              </div>

              {/* Skills List in Category */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center">
                  <label className="block font-bold text-gray-700">Skills inside this category ({skillCatForm.skills?.length || 0})</label>
                  <button
                    type="button"
                    onClick={handleAddSkillToCat}
                    className="text-xs bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Skill
                  </button>
                </div>

                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {skillCatForm.skills?.map((skill, idx) => (
                    <div key={idx} className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={skill.name}
                          onChange={e => handleUpdateSkillInCat(idx, 'name', e.target.value)}
                          placeholder="Skill Name (e.g. Python, HCI)"
                          className="flex-1 p-2 text-xs font-bold border border-gray-300 rounded-lg bg-white"
                        />
                        <select
                          value={skill.level}
                          onChange={e => handleUpdateSkillInCat(idx, 'level', e.target.value)}
                          className="p-2 text-xs font-semibold border border-gray-300 rounded-lg bg-white"
                        >
                          <option value="Advanced">Advanced</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Familiar">Familiar</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteSkillInCat(idx)}
                          className="text-red-500 hover:text-red-700 p-1.5 rounded hover:bg-red-50 cursor-pointer"
                          title="Delete skill"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={skill.description}
                        onChange={e => handleUpdateSkillInCat(idx, 'description', e.target.value)}
                        placeholder="Short description of your experience..."
                        className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-end gap-3 shrink-0">
              <button onClick={() => setIsSkillCatFormOpen(false)} className="px-5 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold hover:bg-gray-100 cursor-pointer">Cancel</button>
              <button onClick={handleSaveSkillCat} className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/95 cursor-pointer shadow-sm">Save Category &amp; Skills</button>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── SUB-MODAL: PUBLICATION FORM ────────────────── */}
      {isPubFormOpen && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden border border-gray-200 max-h-[90vh] flex flex-col">
            <div className="bg-[#111827] text-white p-5 flex justify-between items-center shrink-0">
              <h3 className="text-base font-bold font-display">{editingPub ? 'Edit Publication' : 'Add New Publication'}</h3>
              <button onClick={() => setIsPubFormOpen(false)} className="p-1 hover:bg-gray-800 rounded-lg cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto text-sm">
              <div>
                <label className="block font-bold text-gray-700 mb-1.5">Publication Title *</label>
                <input
                  type="text"
                  value={pubForm.title || ''}
                  onChange={e => setPubForm({ ...pubForm, title: e.target.value })}
                  placeholder="Paper title..."
                  className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-semibold"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-1.5">Authors List *</label>
                  <input
                    type="text"
                    value={pubForm.authors || ''}
                    onChange={e => setPubForm({ ...pubForm, authors: e.target.value })}
                    placeholder="Rasyid, MF; Matsui, T..."
                    className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1.5">Venue / Conference / Journal *</label>
                  <input
                    type="text"
                    value={pubForm.venue || ''}
                    onChange={e => setPubForm({ ...pubForm, venue: e.target.value })}
                    placeholder="ACM CHI, IEEE, etc."
                    className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-1.5">Publication Year</label>
                  <input
                    type="number"
                    value={pubForm.year || new Date().getFullYear()}
                    onChange={e => setPubForm({ ...pubForm, year: Number(e.target.value) })}
                    className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1.5">DOI (optional)</label>
                  <input
                    type="text"
                    placeholder="10.1109/..."
                    value={pubForm.doi || ''}
                    onChange={e => setPubForm({ ...pubForm, doi: e.target.value })}
                    className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1.5">Citations Count</label>
                  <input
                    type="number"
                    value={pubForm.citedByCount || 0}
                    onChange={e => setPubForm({ ...pubForm, citedByCount: Number(e.target.value) })}
                    className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1.5">Tags (comma-separated)</label>
                <input
                  type="text"
                  placeholder="HCI, Eye Tracking, Machine Learning, Digital Health"
                  value={Array.isArray(pubForm.tags) ? pubForm.tags.join(', ') : (pubForm.tags || '')}
                  onChange={e => setPubForm({ ...pubForm, tags: e.target.value as any })}
                  className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1.5">Abstract</label>
                <textarea
                  rows={3}
                  placeholder="Paper abstract summary..."
                  value={pubForm.abstract || ''}
                  onChange={e => setPubForm({ ...pubForm, abstract: e.target.value })}
                  className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 leading-relaxed"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1.5">BibTeX Code</label>
                <textarea
                  rows={3}
                  placeholder="@article{...}"
                  value={pubForm.bibtex || ''}
                  onChange={e => setPubForm({ ...pubForm, bibtex: e.target.value })}
                  className="w-full p-3 text-xs border border-gray-300 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-end gap-3 shrink-0">
              <button onClick={() => setIsPubFormOpen(false)} className="px-5 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold hover:bg-gray-100 cursor-pointer">Cancel</button>
              <button onClick={handleSavePub} className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/95 cursor-pointer shadow-sm">Save Publication</button>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── SUB-MODAL: PROJECT FORM ────────────────── */}
      {isProjFormOpen && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-gray-200 max-h-[90vh] flex flex-col">
            <div className="bg-[#111827] text-white p-5 flex justify-between items-center shrink-0">
              <h3 className="text-base font-bold font-display">{editingProj ? 'Edit Research Project' : 'Add New Project'}</h3>
              <button onClick={() => setIsProjFormOpen(false)} className="p-1 hover:bg-gray-800 rounded-lg cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto text-sm">
              <div>
                <label className="block font-bold text-gray-700 mb-1.5">Project Title *</label>
                <input
                  type="text"
                  value={projForm.title || ''}
                  onChange={e => setProjForm({ ...projForm, title: e.target.value })}
                  placeholder="e.g. EyeWise Systems"
                  className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-semibold"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1.5">Category</label>
                <input
                  type="text"
                  placeholder="System Design / Methodology / Machine Learning"
                  value={projForm.category || ''}
                  onChange={e => setProjForm({ ...projForm, category: e.target.value })}
                  className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1.5">Description *</label>
                <textarea
                  rows={4}
                  value={projForm.description || ''}
                  onChange={e => setProjForm({ ...projForm, description: e.target.value })}
                  placeholder="Project overview and scientific impact..."
                  className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 leading-relaxed"
                />
              </div>

              {/* Project Highlights Section */}
              <div className="space-y-3 pt-2 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <label className="block font-bold text-gray-700">Project Highlights &amp; Versions ({projForm.highlights?.length || 0})</label>
                  <button
                    type="button"
                    onClick={handleAddHighlightToProj}
                    className="text-xs bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200 font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Highlight
                  </button>
                </div>

                <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                  {projForm.highlights?.map((h, idx) => (
                    <div key={idx} className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-2">
                      <div className="flex gap-2 items-center">
                        <input
                          type="text"
                          value={h.version}
                          onChange={e => handleUpdateHighlightInProj(idx, 'version', e.target.value)}
                          placeholder="Version / Scope (e.g. EyeWise 1.1)"
                          className="flex-1 p-2 text-xs font-bold border border-gray-300 rounded-lg bg-white"
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteHighlightInProj(idx)}
                          className="text-red-500 hover:text-red-700 p-1.5 rounded hover:bg-red-50 cursor-pointer"
                          title="Delete highlight"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={h.description}
                        onChange={e => handleUpdateHighlightInProj(idx, 'description', e.target.value)}
                        placeholder="Highlight details..."
                        className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-end gap-3 shrink-0">
              <button onClick={() => setIsProjFormOpen(false)} className="px-5 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold hover:bg-gray-100 cursor-pointer">Cancel</button>
              <button onClick={handleSaveProj} className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/95 cursor-pointer shadow-sm">Save Project</button>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── SUB-MODAL: TIMELINE FORM ────────────────── */}
      {isTimeFormOpen && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden border border-gray-200">
            <div className="bg-[#111827] text-white p-5 flex justify-between items-center">
              <h3 className="text-base font-bold font-display">{editingTime ? 'Edit Timeline Event' : 'Add Timeline Event'}</h3>
              <button onClick={() => setIsTimeFormOpen(false)} className="p-1 hover:bg-gray-800 rounded-lg cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-1.5">Year / Span *</label>
                  <input
                    type="text"
                    placeholder="2023 - Present"
                    value={timeForm.year || ''}
                    onChange={e => setTimeForm({ ...timeForm, year: e.target.value })}
                    className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1.5">Event Type</label>
                  <select
                    value={timeForm.iconType || 'education'}
                    onChange={e => setTimeForm({ ...timeForm, iconType: e.target.value as any })}
                    className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-medium"
                  >
                    <option value="education">Education</option>
                    <option value="research">Research</option>
                    <option value="teaching">Teaching</option>
                    <option value="award">Award</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1.5">Title / Degree *</label>
                <input
                  type="text"
                  placeholder="Ph.D. in Information Sciences"
                  value={timeForm.title || ''}
                  onChange={e => setTimeForm({ ...timeForm, title: e.target.value })}
                  className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-semibold"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1.5">Institution &amp; Location</label>
                <input
                  type="text"
                  placeholder="Nara Institute of Science and Technology (NAIST) | Nara, Japan"
                  value={timeForm.institution || ''}
                  onChange={e => setTimeForm({ ...timeForm, institution: e.target.value })}
                  className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1.5">Description</label>
                <textarea
                  rows={3}
                  value={timeForm.description || ''}
                  onChange={e => setTimeForm({ ...timeForm, description: e.target.value })}
                  className="w-full p-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 leading-relaxed"
                />
              </div>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-end gap-3">
              <button onClick={() => setIsTimeFormOpen(false)} className="px-5 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold hover:bg-gray-100 cursor-pointer">Cancel</button>
              <button onClick={handleSaveTime} className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/95 cursor-pointer shadow-sm">Save Event</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
