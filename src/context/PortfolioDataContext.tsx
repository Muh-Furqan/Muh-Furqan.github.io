import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Publication,
  ResearchProject,
  TimelineEvent,
  SkillCategory,
  Biography,
  HeroData,
  CVData,
  ScholarStats,
  CitationPoint
} from '../types';
import {
  publications as defaultPubs,
  researchProjects as defaultProjects,
  timelineEvents as defaultTimeline,
  skillCategories as defaultSkills,
  biography as defaultBio,
  citationData as defaultCitations
} from '../data';

const defaultHeroData: HeroData = {
  name: "Muhammad Furqan Rasyid, Dr.Eng.",
  greeting: "Hi, I'm",
  affiliation: "Ph.D. Graduate, Nara Institute of Science and Technology (NAIST), Japan",
  title: "Doctor of Engineering | Human-Computer Interaction & Intelligent Systems",
  description: "Doctor of Engineering in Information Science (NAIST, Ubiquitous Computing Systems Lab). Specializing in real-time computer vision, cognitive load sensing, and adaptive feedback systems to support digital wellbeing and eye health. Open to academic, postdoctoral, and faculty research positions."
};

const defaultCVData: CVData = {
  email: "muhammadfurqan218@gmail.com",
  github: "github.com/Muh-Furqan",
  location: "Nara, Japan (Available globally)",
  role: "Doctor of Engineering (Dr.Eng.) • HCI & Intelligent UI Researcher",
  summary: "Doctor of Engineering in Information Science from the Nara Institute of Science and Technology (NAIST), supervised by Prof. Keiichi Yasumoto. Focuses on Human-Computer Interaction, real-time markerless facial and ocular telemetry (MediaPipe, OpenCV, dlib), cognitive workload evaluation (Random Forest, NASA-TLX, SUS), and adaptive feedback interventions. Former University Lecturer (2020–2023) with 15+ supervised undergraduate capstone projects. Published doctoral findings as first author in one SCIE journal paper (Sensors and Materials, 2026) and two peer-reviewed conferences (IEEE ICMU 2025, oral presentation; IPSJ DPSWS 2024), alongside multiple peer-reviewed journal articles."
};

interface PortfolioContextType {
  hero: HeroData;
  cvData: CVData;
  publications: Publication[];
  projects: ResearchProject[];
  timeline: TimelineEvent[];
  skills: SkillCategory[];
  biography: Biography;
  scholarStats: ScholarStats;
  citationChart: CitationPoint[];
  lastUpdated: string;
  loading: boolean;
  adminToken: string | null;
  refreshData: () => Promise<void>;
  
  // Authentication
  loginAdmin: (password: string) => Promise<{ success: boolean; message?: string }>;
  logoutAdmin: () => void;

  // Hero, Bio & CV Updates
  updateHeroData: (hero: Partial<HeroData>) => Promise<boolean>;
  updateCVData: (cv: Partial<CVData>) => Promise<boolean>;
  updateBiographyData: (bio: Partial<Biography>) => Promise<boolean>;
  
  // CRUD operations
  addPublication: (pub: Partial<Publication>) => Promise<boolean>;
  updatePublication: (id: string, pub: Partial<Publication>) => Promise<boolean>;
  deletePublication: (id: string) => Promise<boolean>;
  
  addProject: (proj: Partial<ResearchProject>) => Promise<boolean>;
  updateProject: (id: string, proj: Partial<ResearchProject>) => Promise<boolean>;
  deleteProject: (id: string) => Promise<boolean>;
  
  addTimelineEvent: (event: Partial<TimelineEvent>) => Promise<boolean>;
  updateTimelineEvent: (id: string, event: Partial<TimelineEvent>) => Promise<boolean>;
  deleteTimelineEvent: (id: string) => Promise<boolean>;
  
  addSkillCategory: (cat: Partial<SkillCategory>) => Promise<boolean>;
  updateSkillCategory: (id: string, cat: Partial<SkillCategory>) => Promise<boolean>;
  deleteSkillCategory: (id: string) => Promise<boolean>;
  
  triggerScholarSync: () => Promise<{ success: boolean; stdout?: string; message?: string }>;
}

const defaultStats: ScholarStats = {
  totalCitations: 244,
  hIndex: 8,
  i10Index: 7,
  totalPapers: defaultPubs.length
};

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hero, setHero] = useState<HeroData>(defaultHeroData);
  const [cvData, setCvData] = useState<CVData>(defaultCVData);
  const [publications, setPublications] = useState<Publication[]>(defaultPubs);
  const [projects, setProjects] = useState<ResearchProject[]>(defaultProjects);
  const [timeline, setTimeline] = useState<TimelineEvent[]>(defaultTimeline);
  const [skills, setSkills] = useState<SkillCategory[]>(defaultSkills);
  const [biography, setBiography] = useState<Biography>(defaultBio);
  const [scholarStats, setScholarStats] = useState<ScholarStats>(defaultStats);
  const [citationChart, setCitationChart] = useState<CitationPoint[]>(defaultCitations);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [adminToken, setAdminToken] = useState<string | null>(() => {
    return sessionStorage.getItem('admin_token');
  });

  const getAuthHeaders = () => {
    return {
      'Content-Type': 'application/json',
      'X-Admin-Password': adminToken || ''
    };
  };

  const loginAdmin = async (password: string) => {
    try {
      const res = await fetch('./api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setAdminToken(password);
        sessionStorage.setItem('admin_token', password);
        return { success: true };
      }
      return { success: false, message: data.message || 'Invalid password' };
    } catch (e: any) {
      return { success: false, message: e.message || 'Connection error' };
    }
  };

  const logoutAdmin = () => {
    setAdminToken(null);
    sessionStorage.removeItem('admin_token');
  };

  const fetchFullData = async () => {
    try {
      setLoading(true);
      const res = await fetch('./api/data', { cache: 'no-cache' });
      if (res.ok) {
        const json = await res.json();
        if (json.scholar) {
          if (json.scholar.publications && json.scholar.publications.length > 0) {
            setPublications(json.scholar.publications);
          }
          if (json.scholar.stats) setScholarStats(json.scholar.stats);
          if (json.scholar.citationChart) setCitationChart(json.scholar.citationChart);
          if (json.scholar.lastUpdated) setLastUpdated(json.scholar.lastUpdated);
        }
        if (json.portfolio) {
          if (json.portfolio.hero) setHero(json.portfolio.hero);
          if (json.portfolio.cvData) setCvData(json.portfolio.cvData);
          if (json.portfolio.biography) setBiography(json.portfolio.biography);
          if (json.portfolio.researchProjects) setProjects(json.portfolio.researchProjects);
          if (json.portfolio.timelineEvents) setTimeline(json.portfolio.timelineEvents);
          if (json.portfolio.skillCategories) setSkills(json.portfolio.skillCategories);
        }
        return;
      }
    } catch (e) {
      console.warn('Backend API /api/data not available, falling back to JSON files:', e);
    }

    try {
      const [scholarRes, portfolioRes] = await Promise.all([
        fetch('./scholar_data.json', { cache: 'no-cache' }),
        fetch('./portfolio_data.json', { cache: 'no-cache' })
      ]);

      if (scholarRes.ok) {
        const sData = await scholarRes.json();
        if (sData.publications && sData.publications.length > 0) setPublications(sData.publications);
        if (sData.stats) setScholarStats(sData.stats);
        if (sData.citationChart) setCitationChart(sData.citationChart);
        if (sData.lastUpdated) setLastUpdated(sData.lastUpdated);
      }

      if (portfolioRes.ok) {
        const pData = await portfolioRes.json();
        if (pData.hero) setHero(pData.hero);
        if (pData.cvData) setCvData(pData.cvData);
        if (pData.biography) setBiography(pData.biography);
        if (pData.researchProjects) setProjects(pData.researchProjects);
        if (pData.timelineEvents) setTimeline(pData.timelineEvents);
        if (pData.skillCategories) setSkills(pData.skillCategories);
      }
    } catch (err) {
      console.error('Failed to load JSON files:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFullData();
  }, []);

  // ── Publications CRUD ────────────────────────────────────────────────────────
  const addPublication = async (pub: Partial<Publication>): Promise<boolean> => {
    try {
      const res = await fetch('./api/publications', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(pub)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error adding publication:', e);
    }
    return false;
  };

  const updatePublication = async (id: string, pub: Partial<Publication>): Promise<boolean> => {
    try {
      const res = await fetch(`./api/publications/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(pub)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error updating publication:', e);
    }
    return false;
  };

  const deletePublication = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`./api/publications/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error deleting publication:', e);
    }
    return false;
  };

  // ── Research Projects CRUD ──────────────────────────────────────────────────
  const addProject = async (proj: Partial<ResearchProject>): Promise<boolean> => {
    try {
      const res = await fetch('./api/projects', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(proj)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error adding project:', e);
    }
    return false;
  };

  const updateProject = async (id: string, proj: Partial<ResearchProject>): Promise<boolean> => {
    try {
      const res = await fetch(`./api/projects/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(proj)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error updating project:', e);
    }
    return false;
  };

  const deleteProject = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`./api/projects/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error deleting project:', e);
    }
    return false;
  };

  // ── Timeline Events CRUD ────────────────────────────────────────────────────
  const addTimelineEvent = async (event: Partial<TimelineEvent>): Promise<boolean> => {
    try {
      const res = await fetch('./api/timeline', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(event)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error adding timeline event:', e);
    }
    return false;
  };

  const updateTimelineEvent = async (id: string, event: Partial<TimelineEvent>): Promise<boolean> => {
    try {
      const res = await fetch(`./api/timeline/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(event)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error updating timeline event:', e);
    }
    return false;
  };

  const deleteTimelineEvent = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`./api/timeline/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error deleting timeline event:', e);
    }
    return false;
  };

  // ── Skills CRUD ─────────────────────────────────────────────────────────────
  const addSkillCategory = async (cat: Partial<SkillCategory>): Promise<boolean> => {
    try {
      const res = await fetch('./api/skills', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(cat)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error adding skill category:', e);
    }
    return false;
  };

  const updateSkillCategory = async (id: string, cat: Partial<SkillCategory>): Promise<boolean> => {
    try {
      const res = await fetch(`./api/skills/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(cat)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error updating skill category:', e);
    }
    return false;
  };

  const deleteSkillCategory = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`./api/skills/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error deleting skill category:', e);
    }
    return false;
  };

  // ── Biography Update ────────────────────────────────────────────────────────
  const updateBiographyData = async (bio: Partial<Biography>): Promise<boolean> => {
    try {
      const res = await fetch('./api/biography', {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(bio)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error updating biography:', e);
    }
    return false;
  };

  const updateHeroData = async (hData: Partial<HeroData>): Promise<boolean> => {
    try {
      const res = await fetch('./api/hero', {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(hData)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error updating hero data:', e);
    }
    return false;
  };

  const updateCVData = async (cData: Partial<CVData>): Promise<boolean> => {
    try {
      const res = await fetch('./api/cv', {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(cData)
      });
      if (res.ok) {
        await fetchFullData();
        return true;
      }
    } catch (e) {
      console.error('Error updating CV data:', e);
    }
    return false;
  };

  // ── OpenAlex Auto-Sync Trigger ──────────────────────────────────────────────
  const triggerScholarSync = async () => {
    try {
      const res = await fetch('./api/scholar/sync', {
        method: 'POST',
        headers: getAuthHeaders()
      });
      const data = await res.json();
      if (data.success) {
        await fetchFullData();
      }
      return data;
    } catch (e: any) {
      return { success: false, message: e.message };
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        hero,
        cvData,
        publications,
        projects,
        timeline,
        skills,
        biography,
        scholarStats,
        citationChart,
        lastUpdated,
        loading,
        adminToken,
        refreshData: fetchFullData,
        loginAdmin,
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
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolioData = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolioData must be used within a PortfolioDataProvider');
  }
  return ctx;
};
