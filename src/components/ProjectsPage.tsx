import { useState, useEffect } from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  updated_at: string;
  topics?: string[];
}

const GITHUB_USERNAME = 'Muh-Furqan';

export default function ProjectsPage() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const fetchRepos = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
        );
        if (!res.ok) {
          throw new Error(`GitHub API returned ${res.status}`);
        }
        const data: GitHubRepo[] = await res.json();
        if (!active) return;

        // Exclude forks and the portfolio website repo itself unless it's the only one
        const projectRepos = data.filter(
          (r) => !r.fork && r.name.toLowerCase() !== `${GITHUB_USERNAME.toLowerCase()}.github.io`
        );
        setRepos(projectRepos);
        setError(null);
      } catch (err: any) {
        if (active) {
          setError('Unable to load repositories from GitHub right now.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchRepos();
    return () => {
      active = false;
    };
  }, []);

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short'
      });
    } catch {
      return iso;
    }
  };

  return (
    <section id="projects" className="scroll-mt-20 py-10 md:py-12 px-6 md:px-12 max-w-4xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b border-gray-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-primary dark:text-slate-100 leading-tight">
            Projects
          </h1>
          <p className="font-sans text-sm text-gray-600 dark:text-slate-400 mt-1.5">
            Open-Source Software &amp; Implementations
          </p>
        </div>

        <a
          href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 md:mt-0 text-xs font-sans text-primary dark:text-sky-400 hover:underline font-medium inline-flex items-center gap-1.5"
        >
          <Github className="w-3.5 h-3.5" />
          github.com/{GITHUB_USERNAME}
          <ExternalLink className="w-3 h-3" />
        </a>
      </header>

      {loading ? (
        <p className="font-sans text-sm text-gray-500 dark:text-slate-400 py-6">
          Loading public repositories from GitHub…
        </p>
      ) : error ? (
        <div className="border-l-2 border-gray-300 dark:border-slate-700 pl-4 py-1 text-sm font-sans text-gray-600 dark:text-slate-400">
          {error}{' '}
          <a
            href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary dark:text-sky-400 hover:underline font-medium"
          >
            View directly on GitHub
          </a>
          .
        </div>
      ) : repos.length === 0 ? (
        <div className="border-l-2 border-primary dark:border-sky-400 pl-5 py-1 space-y-2">
          <p className="font-sans text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
            Public project repositories created under{' '}
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary dark:text-sky-400 hover:underline font-medium"
            >
              github.com/{GITHUB_USERNAME}
            </a>{' '}
            will appear here automatically with direct links.
          </p>
          <p className="font-sans text-xs text-gray-500 dark:text-slate-400">
            Currently, no public project repositories (outside the portfolio site itself) are published yet.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200 dark:divide-slate-800">
          {repos.map((repo) => (
            <article key={repo.id} className="py-5 first:pt-0 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-primary dark:text-slate-100">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex items-center gap-1.5"
                  >
                    {repo.name}
                    <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                  </a>
                </h2>

                <span className="font-mono text-xs text-gray-500 dark:text-slate-400">
                  {[
                    repo.language,
                    repo.stargazers_count > 0 ? `${repo.stargazers_count} stars` : null,
                    `Updated ${formatDate(repo.updated_at)}`
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              </div>

              {repo.description && (
                <p className="font-sans text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
                  {repo.description}
                </p>
              )}

              <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary dark:text-sky-400 hover:underline font-medium inline-flex items-center gap-1"
                >
                  View Repository <ExternalLink className="w-3 h-3" />
                </a>
                {repo.topics && repo.topics.length > 0 && (
                  <span className="text-gray-500 dark:text-slate-400">
                    · {repo.topics.slice(0, 4).join(', ')}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
