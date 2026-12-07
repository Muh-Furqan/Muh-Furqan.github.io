import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Load environment variables from .env
dotenv.config({ path: path.join(rootDir, '.env') });

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const SCHOLAR_PATH = path.join(rootDir, 'public', 'scholar_data.json');
const PORTFOLIO_PATH = path.join(rootDir, 'public', 'portfolio_data.json');
const PYTHON_SCRIPT = path.join(rootDir, 'scripts', 'fetch_all_scholar.py');

// Brute-force lockout state per client IP
const loginAttempts = new Map(); // IP -> { count, lockedUntil }
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

function readJsonFile(filePath, fallback = {}) {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
  }
  return fallback;
}

function writeJsonFile(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
    return false;
  }
}

export function handleApiRequest(req, res, next) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const method = req.method;

  if (!pathname.startsWith('/api')) {
    return next();
  }

  // Client IP for brute force tracking
  const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';

  // Parse JSON body
  let bodyStr = '';
  req.on('data', chunk => { bodyStr += chunk; });
  req.on('end', () => {
    let body = {};
    if (bodyStr) {
      try { body = JSON.parse(bodyStr); } catch (e) { /* ignore parse error */ }
    }

    res.setHeader('Content-Type', 'application/json');

    // Helper for sending JSON
    const sendJson = (status, data) => {
      res.statusCode = status;
      res.end(JSON.stringify(data));
    };

    try {
      // ── GET /api/data (Public Read-Only) ──────────────────────────────────────
      if (method === 'GET' && pathname === '/api/data') {
        const scholar = readJsonFile(SCHOLAR_PATH, { publications: [], stats: {}, citationChart: [] });
        const portfolio = readJsonFile(PORTFOLIO_PATH, { biography: {}, researchProjects: [], timelineEvents: [], skillCategories: [] });
        return sendJson(200, { scholar, portfolio });
      }

      // ── POST /api/auth/login (Rate Limited & Protected) ──────────────────────
      if (method === 'POST' && pathname === '/api/auth/login') {
        const attemptData = loginAttempts.get(clientIp) || { count: 0, lockedUntil: 0 };
        const now = Date.now();

        // Check if client IP is currently locked out
        if (attemptData.lockedUntil && attemptData.lockedUntil > now) {
          const minutesLeft = Math.ceil((attemptData.lockedUntil - now) / 60000);
          return sendJson(429, {
            success: false,
            message: `Too many failed attempts. Admin login is locked. Try again in ${minutesLeft} minute(s).`
          });
        }

        const password = body.password;
        if (password === ADMIN_PASSWORD) {
          // Success: reset rate limit attempts for IP
          loginAttempts.delete(clientIp);
          return sendJson(200, { success: true, token: ADMIN_PASSWORD, message: 'Authentication successful' });
        } else {
          // Failed attempt: increment counter
          attemptData.count = (attemptData.count || 0) + 1;
          if (attemptData.count >= MAX_FAILED_ATTEMPTS) {
            attemptData.lockedUntil = now + LOCKOUT_DURATION_MS;
            loginAttempts.set(clientIp, attemptData);
            return sendJson(429, {
              success: false,
              message: `Too many failed attempts (5/5). Login locked for 15 minutes.`
            });
          } else {
            loginAttempts.set(clientIp, attemptData);
            const remaining = MAX_FAILED_ATTEMPTS - attemptData.count;
            return sendJson(401, {
              success: false,
              message: `Invalid admin password. (${remaining} attempt(s) remaining)`
            });
          }
        }
      }

      // ── SECURITY AUTHENTICATION CHECK FOR ALL MUTATING ENDPOINTS ─────────────
      const clientPassword = req.headers['x-admin-password'] || (req.headers['authorization'] ? req.headers['authorization'].replace('Bearer ', '') : '');
      if (clientPassword !== ADMIN_PASSWORD) {
        return sendJson(401, {
          success: false,
          message: 'Unauthorized: Valid Admin Password required to perform CRUD modifications.'
        });
      }

      // ── POST /api/scholar/sync (Admin Only) ───────────────────────────────────
      if (method === 'POST' && pathname === '/api/scholar/sync') {
        exec(`python "${PYTHON_SCRIPT}"`, (error, stdout, stderr) => {
          if (error) {
            console.error('Python sync error:', error);
            return sendJson(500, { success: false, message: error.message, stderr, stdout });
          }
          const updatedScholar = readJsonFile(SCHOLAR_PATH);
          return sendJson(200, { success: true, stdout, scholar: updatedScholar });
        });
        return;
      }

      // ── PUBLICATIONS CRUD ───────────────────────────────────────────────────────
      if (pathname.startsWith('/api/publications')) {
        const scholar = readJsonFile(SCHOLAR_PATH, { publications: [], stats: {}, citationChart: [] });
        const pubs = scholar.publications || [];

        if (method === 'POST') {
          const newPub = {
            id: body.id || `pub-${Date.now()}`,
            title: body.title || 'Untitled Publication',
            authors: body.authors || '',
            venue: body.venue || '',
            year: Number(body.year) || new Date().getFullYear(),
            tags: Array.isArray(body.tags) ? body.tags : (body.tags ? body.tags.split(',').map(t => t.trim()) : []),
            doi: body.doi || null,
            bibtex: body.bibtex || '',
            abstract: body.abstract || '',
            citedByCount: Number(body.citedByCount) || 0
          };
          pubs.unshift(newPub);
          scholar.publications = pubs;
          scholar.stats = scholar.stats || {};
          scholar.stats.totalPapers = pubs.length;
          scholar.lastUpdated = new Date().toISOString();
          writeJsonFile(SCHOLAR_PATH, scholar);
          return sendJson(201, { success: true, publication: newPub, scholar });
        }

        if (method === 'PUT') {
          const id = pathname.replace('/api/publications/', '');
          const idx = pubs.findIndex(p => p.id === id);
          if (idx === -1) return sendJson(404, { success: false, message: 'Publication not found' });

          pubs[idx] = {
            ...pubs[idx],
            ...body,
            year: Number(body.year) || pubs[idx].year,
            tags: Array.isArray(body.tags) ? body.tags : (typeof body.tags === 'string' ? body.tags.split(',').map(t => t.trim()) : pubs[idx].tags)
          };
          scholar.publications = pubs;
          scholar.lastUpdated = new Date().toISOString();
          writeJsonFile(SCHOLAR_PATH, scholar);
          return sendJson(200, { success: true, publication: pubs[idx], scholar });
        }

        if (method === 'DELETE') {
          const id = pathname.replace('/api/publications/', '');
          scholar.publications = pubs.filter(p => p.id !== id);
          scholar.stats = scholar.stats || {};
          scholar.stats.totalPapers = scholar.publications.length;
          scholar.lastUpdated = new Date().toISOString();
          writeJsonFile(SCHOLAR_PATH, scholar);
          return sendJson(200, { success: true, scholar });
        }
      }

      // ── PROJECTS CRUD ──────────────────────────────────────────────────────────
      if (pathname.startsWith('/api/projects')) {
        const portfolio = readJsonFile(PORTFOLIO_PATH, { researchProjects: [] });
        let projects = portfolio.researchProjects || [];

        if (method === 'POST') {
          const newProject = {
            id: body.id || `proj-${Date.now()}`,
            title: body.title || 'New Project',
            category: body.category || 'General',
            description: body.description || '',
            highlights: body.highlights || []
          };
          projects.unshift(newProject);
          portfolio.researchProjects = projects;
          writeJsonFile(PORTFOLIO_PATH, portfolio);
          return sendJson(201, { success: true, project: newProject, portfolio });
        }

        if (method === 'PUT') {
          const id = pathname.replace('/api/projects/', '');
          const idx = projects.findIndex(p => p.id === id);
          if (idx === -1) return sendJson(404, { success: false, message: 'Project not found' });

          projects[idx] = { ...projects[idx], ...body };
          portfolio.researchProjects = projects;
          writeJsonFile(PORTFOLIO_PATH, portfolio);
          return sendJson(200, { success: true, project: projects[idx], portfolio });
        }

        if (method === 'DELETE') {
          const id = pathname.replace('/api/projects/', '');
          portfolio.researchProjects = projects.filter(p => p.id !== id);
          writeJsonFile(PORTFOLIO_PATH, portfolio);
          return sendJson(200, { success: true, portfolio });
        }
      }

      // ── TIMELINE CRUD ──────────────────────────────────────────────────────────
      if (pathname.startsWith('/api/timeline')) {
        const portfolio = readJsonFile(PORTFOLIO_PATH, { timelineEvents: [] });
        let events = portfolio.timelineEvents || [];

        if (method === 'POST') {
          const newEvent = {
            id: body.id || `time-${Date.now()}`,
            year: body.year || '2025',
            title: body.title || 'New Event',
            institution: body.institution || '',
            description: body.description || '',
            iconType: body.iconType || 'education'
          };
          events.unshift(newEvent);
          portfolio.timelineEvents = events;
          writeJsonFile(PORTFOLIO_PATH, portfolio);
          return sendJson(201, { success: true, event: newEvent, portfolio });
        }

        if (method === 'PUT') {
          const id = pathname.replace('/api/timeline/', '');
          const idx = events.findIndex(e => e.id === id);
          if (idx === -1) return sendJson(404, { success: false, message: 'Timeline event not found' });

          events[idx] = { ...events[idx], ...body };
          portfolio.timelineEvents = events;
          writeJsonFile(PORTFOLIO_PATH, portfolio);
          return sendJson(200, { success: true, event: events[idx], portfolio });
        }

        if (method === 'DELETE') {
          const id = pathname.replace('/api/timeline/', '');
          portfolio.timelineEvents = events.filter(e => e.id !== id);
          writeJsonFile(PORTFOLIO_PATH, portfolio);
          return sendJson(200, { success: true, portfolio });
        }
      }

      // ── SKILLS CRUD ────────────────────────────────────────────────────────────
      if (pathname.startsWith('/api/skills')) {
        const portfolio = readJsonFile(PORTFOLIO_PATH, { skillCategories: [] });
        let categories = portfolio.skillCategories || [];

        if (method === 'POST') {
          const newCat = {
            id: body.id || `skill-cat-${Date.now()}`,
            title: body.title || 'New Skill Category',
            skills: body.skills || []
          };
          categories.push(newCat);
          portfolio.skillCategories = categories;
          writeJsonFile(PORTFOLIO_PATH, portfolio);
          return sendJson(201, { success: true, category: newCat, portfolio });
        }

        if (method === 'PUT') {
          const id = pathname.replace('/api/skills/', '');
          const idx = categories.findIndex(c => c.id === id);
          if (idx === -1) return sendJson(404, { success: false, message: 'Category not found' });

          categories[idx] = { ...categories[idx], ...body };
          portfolio.skillCategories = categories;
          writeJsonFile(PORTFOLIO_PATH, portfolio);
          return sendJson(200, { success: true, category: categories[idx], portfolio });
        }

        if (method === 'DELETE') {
          const id = pathname.replace('/api/skills/', '');
          portfolio.skillCategories = categories.filter(c => c.id !== id);
          writeJsonFile(PORTFOLIO_PATH, portfolio);
          return sendJson(200, { success: true, portfolio });
        }
      }

      // ── HERO UPDATE ────────────────────────────────────────────────────────────
      if (pathname === '/api/hero' && method === 'PUT') {
        const portfolio = readJsonFile(PORTFOLIO_PATH, { hero: {} });
        portfolio.hero = { ...portfolio.hero, ...body };
        writeJsonFile(PORTFOLIO_PATH, portfolio);
        return sendJson(200, { success: true, hero: portfolio.hero, portfolio });
      }

      // ── CV UPDATE ───────────────────────────────────────────────────────────────
      if (pathname === '/api/cv' && method === 'PUT') {
        const portfolio = readJsonFile(PORTFOLIO_PATH, { cvData: {} });
        portfolio.cvData = { ...portfolio.cvData, ...body };
        writeJsonFile(PORTFOLIO_PATH, portfolio);
        return sendJson(200, { success: true, cvData: portfolio.cvData, portfolio });
      }

      // ── BIOGRAPHY UPDATE ────────────────────────────────────────────────────────
      if (pathname === '/api/biography' && method === 'PUT') {
        const portfolio = readJsonFile(PORTFOLIO_PATH, { biography: {} });
        portfolio.biography = { ...portfolio.biography, ...body };
        writeJsonFile(PORTFOLIO_PATH, portfolio);
        return sendJson(200, { success: true, biography: portfolio.biography, portfolio });
      }

      return sendJson(404, { success: false, message: 'Route not found' });
    } catch (err) {
      console.error('API Error:', err);
      return sendJson(500, { success: false, message: err.message });
    }
  });
}
