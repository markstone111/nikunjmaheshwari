import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Github,
  Star,
  GitFork,
  Flame,
  Users,
  BookMarked,
  ExternalLink,
  RefreshCw,
  Activity,
} from 'lucide-react';

const GITHUB_USERNAME = 'markstone111';
const CACHE_KEY = 'nikunj_gh_stats_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

const FLAGSHIP_REPOS = [
  'nehu-reporting',
  'Civic_Resolve',
  'pomniter-app',
  'Satya',
  'Should_I_Bunk',
  'nikunjmaheshwari',
];

interface GitHubRepoSummary {
  name: string;
  description: string;
  url: string;
  homepage: string | null;
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
  isFlagship: boolean;
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface LanguageStat {
  name: string;
  count: number;
  percentage: number;
}

interface GitHubStatsData {
  status: 'success';
  mode: 'graphql' | 'rest';
  profile: {
    login: string;
    name: string;
    avatarUrl: string;
    htmlUrl: string;
    publicRepos: number;
    followers: number;
    following: number;
  };
  stats: {
    totalStars: number;
    totalForks: number;
    currentStreakDays: number;
    longestStreakDays: number;
    activeDaysWindow: number;
    contributionsCount: number;
    contributionsLabel: string;
    streakLabel: string;
    topLanguages: LanguageStat[];
  };
  pinnedRepos: GitHubRepoSummary[];
  heatmap: ContributionDay[];
  updatedAt: string;
}

const HEATMAP_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-gray-200 dark:bg-tars-gray border-black/15 dark:border-white/10',
  1: 'bg-green-200 dark:bg-green-950 border-black/40',
  2: 'bg-green-300 dark:bg-green-700 border-black/60',
  3: 'bg-brutal-green dark:bg-green-500 border-black',
  4: 'bg-green-600 dark:bg-brutal-green border-black',
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: 'bg-brutal-blue',
  JavaScript: 'bg-brutal-yellow',
  Python: 'bg-brutal-green',
  Dart: 'bg-cyan-300',
  Kotlin: 'bg-brutal-purple',
  Go: 'bg-sky-300',
  HTML: 'bg-orange-300',
  CSS: 'bg-brutal-pink',
  'C++': 'bg-indigo-300',
  C: 'bg-gray-300',
};

function formatRelativeDate(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days <= 0) return 'today';
  if (days === 1) return '1d ago';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

function levelFromCount(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function computeStreaks(days: Array<{ date: string; count: number }>) {
  let longest = 0;
  let running = 0;
  let activeDays = 0;
  for (const day of days) {
    if (day.count > 0) {
      activeDays += 1;
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }
  let current = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) idx -= 1;
  while (idx >= 0 && days[idx].count > 0) {
    current += 1;
    idx -= 1;
  }
  return { current, longest, activeDays };
}

async function fetchClientRestFallback(): Promise<GitHubStatsData> {
  const [userRes, reposRes, eventsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`),
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100`),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    throw new Error('GitHub public API rate-limited or unreachable');
  }

  const user = await userRes.json();
  const allRepos: Array<{
    name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    pushed_at: string;
    fork: boolean;
  }> = await reposRes.json();
  const events: Array<{
    type: string;
    created_at: string;
    payload?: { size?: number; distinct_size?: number; commits?: unknown[] };
  }> = eventsRes.ok ? await eventsRes.json() : [];

  const ownRepos = allRepos.filter((r) => !r.fork);
  const totalStars = ownRepos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = ownRepos.reduce((sum, r) => sum + r.forks_count, 0);

  const dailyCounts = new Map<string, number>();
  let totalEvents = 0;
  for (const ev of events) {
    if (!ev.created_at) continue;
    const key = ev.created_at.slice(0, 10);
    const weight =
      ev.type === 'PushEvent'
        ? ev.payload?.distinct_size ?? ev.payload?.size ?? ev.payload?.commits?.length ?? 1
        : 1;
    const safeWeight = Math.max(1, weight);
    dailyCounts.set(key, (dailyCounts.get(key) ?? 0) + safeWeight);
    totalEvents += safeWeight;
  }

  const today = new Date();
  const heatmap: ContributionDay[] = [];
  for (let i = 83; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    const count = dailyCounts.get(key) ?? 0;
    heatmap.push({ date: key, count, level: levelFromCount(count) });
  }

  const streaks = computeStreaks(heatmap);

  const langCounts = new Map<string, number>();
  let langTotal = 0;
  for (const r of ownRepos) {
    if (!r.language) continue;
    langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
    langTotal += 1;
  }
  const topLanguages: LanguageStat[] =
    langTotal === 0
      ? []
      : Array.from(langCounts.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, count]) => ({
            name,
            count,
            percentage: Math.round((count / langTotal) * 100),
          }));

  const flagshipSet = new Set(FLAGSHIP_REPOS.map((f) => f.toLowerCase()));
  const chosen: typeof ownRepos = [];
  const used = new Set<string>();
  for (const name of FLAGSHIP_REPOS) {
    const found = ownRepos.find((r) => r.name.toLowerCase() === name.toLowerCase());
    if (found) {
      chosen.push(found);
      used.add(found.name.toLowerCase());
    }
  }
  const rest = ownRepos
    .filter((r) => !used.has(r.name.toLowerCase()))
    .sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at));
  for (const r of rest) {
    if (chosen.length >= 6) break;
    chosen.push(r);
  }

  return {
    status: 'success',
    mode: 'rest',
    profile: {
      login: user.login,
      name: user.name ?? user.login,
      avatarUrl: user.avatar_url,
      htmlUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
    },
    stats: {
      totalStars,
      totalForks,
      currentStreakDays: streaks.current,
      longestStreakDays: streaks.longest,
      activeDaysWindow: streaks.activeDays,
      contributionsCount: totalEvents,
      contributionsLabel: 'Recent Public Activity',
      streakLabel: 'Public Push Streak',
      topLanguages,
    },
    pinnedRepos: chosen.map((r) => ({
      name: r.name,
      description: r.description ?? 'Open-source repository.',
      url: r.html_url,
      homepage: r.homepage || null,
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
      pushedAt: r.pushed_at,
      isFlagship: flagshipSet.has(r.name.toLowerCase()),
    })),
    heatmap,
    updatedAt: new Date().toISOString(),
  };
}

export default function GitHubStats() {
  const [data, setData] = useState<GitHubStatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const loadStats = useCallback(async (bypassCache = false) => {
    setError(null);
    if (!bypassCache) {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as { ts: number; data: GitHubStatsData };
          if (Date.now() - cached.ts < CACHE_TTL_MS && cached.data?.status === 'success') {
            setData(cached.data);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }
    }

    try {
      let resolved: GitHubStatsData | null = null;
      const apiRes = await fetch('/api/github', { headers: { Accept: 'application/json' } });
      const contentType = apiRes.headers.get('content-type') || '';

      if (apiRes.ok && contentType.includes('application/json')) {
        const json = (await apiRes.json()) as GitHubStatsData;
        if (json?.status === 'success') {
          resolved = json;
        }
      }

      if (!resolved) {
        resolved = await fetchClientRestFallback();
      }

      setData(resolved);
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: resolved }));
      } catch {
        // Ignore storage quota issues
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach GitHub telemetry.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadStats(false);
  }, [loadStats]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadStats(true);
  };

  // Group 84 days into 12 columns of 7 days (Sunday..Saturday-style grid)
  const weeks: ContributionDay[][] = [];
  if (data?.heatmap) {
    for (let i = 0; i < data.heatmap.length; i += 7) {
      weeks.push(data.heatmap.slice(i, i + 7));
    }
  }

  return (
    <section
      id="github"
      className="py-20 bg-brutal-bg dark:bg-tars-board font-sans border-t-4 border-black transition-colors duration-300"
    >
      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 mb-3 bg-brutal-green text-black border-2 border-black font-mono font-bold text-xs uppercase shadow-brutal-sm">
                <Activity size={13} />
                {data
                  ? `LIVE // GITHUB ${data.mode.toUpperCase()} API`
                  : 'LIVE // GITHUB TELEMETRY'}
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white uppercase tracking-tighter drop-shadow-[3px_3px_0_rgba(74,222,128,1)]">
                Proof of Ship
              </h2>
            </div>

            <div className="flex items-center gap-2.5 self-start md:self-end">
              <button
                type="button"
                onClick={handleRefresh}
                disabled={loading || refreshing}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-tars-dark text-black dark:text-white border-2 border-black font-mono font-bold text-xs uppercase shadow-brutal-sm hover:bg-brutal-yellow hover:text-black transition-colors disabled:opacity-50 cursor-pointer"
                title="Refresh GitHub telemetry"
              >
                <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
                Sync
              </button>
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-black text-brutal-green dark:bg-brutal-green dark:text-black border-2 border-black font-mono font-black text-xs uppercase shadow-brutal-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
              >
                <Github size={14} />
                @{GITHUB_USERNAME}
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Loading Skeleton */}
          {loading && !data && (
            <div className="border-4 border-black bg-white dark:bg-tars-dark p-6 sm:p-8 shadow-brutal space-y-6 animate-pulse">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[0, 1, 2, 3].map((k) => (
                  <div key={k} className="h-24 bg-gray-200 dark:bg-tars-gray border-3 border-black" />
                ))}
              </div>
              <div className="h-28 bg-gray-200 dark:bg-tars-gray border-3 border-black" />
              <div className="grid md:grid-cols-3 gap-4">
                {[0, 1, 2].map((k) => (
                  <div key={k} className="h-28 bg-gray-200 dark:bg-tars-gray border-3 border-black" />
                ))}
              </div>
            </div>
          )}

          {/* Error Fallback */}
          {!loading && error && !data && (
            <div className="border-4 border-black bg-brutal-yellow text-black p-6 sm:p-8 shadow-brutal flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono font-black text-xs uppercase tracking-widest mb-1">
                  TELEMETRY TEMPORARILY UNAVAILABLE
                </div>
                <p className="font-bold text-sm sm:text-base">{error}</p>
              </div>
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn bg-black text-brutal-green text-xs font-mono uppercase inline-flex items-center gap-2 shrink-0"
              >
                <Github size={15} />
                Open GitHub Profile
              </a>
            </div>
          )}

          {/* Live GitHub Telemetry Board */}
          {data && (
            <div className="space-y-6">
              {/* 4 KPI Tiles */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="border-4 border-black bg-brutal-green text-black p-5 shadow-brutal flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono font-bold text-[11px] uppercase tracking-wider">
                    <span>Public Repos</span>
                    <BookMarked size={15} />
                  </div>
                  <div className="text-4xl font-black tracking-tighter mt-2">
                    {data.profile.publicRepos}
                  </div>
                </div>

                <div className="border-4 border-black bg-brutal-yellow text-black p-5 shadow-brutal flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono font-bold text-[11px] uppercase tracking-wider">
                    <span>Total Stars</span>
                    <Star size={15} />
                  </div>
                  <div className="text-4xl font-black tracking-tighter mt-2">
                    {data.stats.totalStars}
                  </div>
                </div>

                <div className="border-4 border-black bg-brutal-pink text-black p-5 shadow-brutal flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono font-bold text-[11px] uppercase tracking-wider">
                    <span>
                      {data.stats.currentStreakDays > 0 ? data.stats.streakLabel : 'Active Days'}
                    </span>
                    <Flame size={15} />
                  </div>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-4xl font-black tracking-tighter">
                      {data.stats.currentStreakDays > 0
                        ? `${data.stats.currentStreakDays}d`
                        : `${data.stats.activeDaysWindow}d`}
                    </span>
                    <span className="font-mono text-[11px] font-bold opacity-80">
                      best {data.stats.longestStreakDays}d
                    </span>
                  </div>
                </div>

                <div className="border-4 border-black bg-brutal-blue text-black p-5 shadow-brutal flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono font-bold text-[11px] uppercase tracking-wider">
                    <span>Followers</span>
                    <Users size={15} />
                  </div>
                  <div className="text-4xl font-black tracking-tighter mt-2">
                    {data.profile.followers}
                  </div>
                </div>
              </div>

              {/* Contribution Heatmap + Language Bar */}
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 border-4 border-black bg-white dark:bg-tars-dark p-5 sm:p-6 shadow-brutal flex flex-col justify-between gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-gray-300 dark:border-gray-700 pb-2.5">
                    <span className="font-mono font-black text-xs uppercase tracking-wider text-black dark:text-white">
                      12-Week Activity Matrix ({data.stats.activeDaysWindow} active days)
                    </span>
                    <span className="font-mono font-bold text-[11px] text-gray-600 dark:text-gray-400">
                      {data.stats.contributionsCount} {data.stats.contributionsLabel.toLowerCase()}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-1.5 shrink-0 flex-1">
                        {week.map((day) => (
                          <div
                            key={day.date}
                            title={`${day.date}: ${day.count} ${data.mode === 'graphql' ? 'contributions' : 'public events'}`}
                            className={`aspect-square w-full min-w-[12px] max-w-[24px] border ${HEATMAP_COLORS[day.level]} transition-transform hover:scale-125`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono font-bold uppercase text-gray-500 dark:text-gray-400">
                    <span>
                      {data.mode === 'graphql'
                        ? 'Full contribution calendar via GitHub GraphQL'
                        : 'Recent public push events via GitHub REST (add GITHUB_TOKEN on Vercel for 365d graph)'}
                    </span>
                    <div className="flex items-center gap-1">
                      <span>Less</span>
                      {([0, 1, 2, 3, 4] as const).map((lvl) => (
                        <span key={lvl} className={`w-3 h-3 border ${HEATMAP_COLORS[lvl]}`} />
                      ))}
                      <span>More</span>
                    </div>
                  </div>
                </div>

                {/* Top Languages Breakdown */}
                <div className="border-4 border-black bg-white dark:bg-tars-dark p-5 sm:p-6 shadow-brutal flex flex-col justify-between gap-4">
                  <div className="font-mono font-black text-xs uppercase tracking-wider text-black dark:text-white border-b-2 border-dashed border-gray-300 dark:border-gray-700 pb-2.5">
                    Primary Languages
                  </div>

                  {/* Stacked Bar */}
                  <div className="flex w-full h-5 border-2 border-black overflow-hidden bg-gray-200 dark:bg-tars-gray">
                    {data.stats.topLanguages.map((lang) => (
                      <div
                        key={lang.name}
                        style={{ width: `${Math.max(lang.percentage, 4)}%` }}
                        className={`${LANG_COLORS[lang.name] || 'bg-brutal-yellow'} h-full border-r border-black last:border-r-0`}
                        title={`${lang.name}: ${lang.percentage}% (${lang.count} repos)`}
                      />
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {data.stats.topLanguages.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex items-center justify-between gap-2 text-xs font-mono font-bold text-black dark:text-gray-200"
                      >
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <span
                            className={`w-3 h-3 border border-black shrink-0 ${LANG_COLORS[lang.name] || 'bg-brutal-yellow'}`}
                          />
                          <span className="truncate">{lang.name}</span>
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">{lang.percentage}%</span>
                      </div>
                    ))}
                  </div>

                  <div className="font-mono text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase">
                    Updated {formatRelativeDate(data.updatedAt)} · {data.stats.totalForks} total forks
                  </div>
                </div>
              </div>

              {/* Pinned / Flagship Repositories Grid */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono font-black text-xs uppercase tracking-widest text-gray-700 dark:text-gray-300">
                    PINNED &amp; FLAGSHIP REPOSITORIES
                  </span>
                  <span className="font-mono text-[11px] font-bold text-gray-500 dark:text-gray-400">
                    {data.pinnedRepos.length} REPOS
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.pinnedRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group border-3 border-black bg-white dark:bg-tars-dark p-4 shadow-brutal-sm hover:shadow-brutal hover:-translate-y-1 transition-all flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <span className="font-mono font-black text-sm text-black dark:text-brutal-green group-hover:underline truncate">
                            {repo.name}
                          </span>
                          <ExternalLink
                            size={14}
                            className="shrink-0 text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white"
                          />
                        </div>
                        <p className="text-xs sm:text-[13px] font-medium text-gray-700 dark:text-gray-300 line-clamp-2 leading-snug">
                          {repo.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/10 dark:border-white/10 font-mono text-[11px] font-bold text-gray-700 dark:text-gray-300">
                        <div className="flex items-center gap-2.5">
                          {repo.language && (
                            <span className="inline-flex items-center gap-1">
                              <span
                                className={`w-2.5 h-2.5 border border-black ${LANG_COLORS[repo.language] || 'bg-brutal-yellow'}`}
                              />
                              {repo.language}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-0.5">
                            <Star size={12} />
                            {repo.stars}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <GitFork size={12} />
                            {repo.forks}
                          </span>
                        </div>
                        <span className="text-[10px] text-gray-500 dark:text-gray-400">
                          {formatRelativeDate(repo.pushedAt)}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
