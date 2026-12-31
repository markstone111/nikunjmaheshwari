export const config = {
  runtime: 'edge',
};

const GITHUB_USERNAME = 'markstone111';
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

interface GitHubStatsPayload {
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

interface RestUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface RestRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at: string;
  fork: boolean;
}

interface RestEvent {
  type: string;
  created_at: string;
  payload?: {
    size?: number;
    distinct_size?: number;
    commits?: unknown[];
  };
}

function levelFromCount(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function formatDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function computeStreaks(days: Array<{ date: string; count: number }>): {
  current: number;
  longest: number;
  activeDays: number;
} {
  if (days.length === 0) return { current: 0, longest: 0, activeDays: 0 };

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

  // Current streak allows today to be 0 if user hasn't pushed yet today
  let current = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) {
    idx -= 1;
  }
  while (idx >= 0 && days[idx].count > 0) {
    current += 1;
    idx -= 1;
  }

  return { current, longest, activeDays };
}

function buildLanguageStats(repos: Array<{ language: string | null }>): LanguageStat[] {
  const counts = new Map<string, number>();
  let total = 0;
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    total += 1;
  }
  if (total === 0) return [];

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / total) * 100),
    }));
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs = 6500): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchViaGraphQL(token: string): Promise<GitHubStatsPayload> {
  const query = `
    query($login: String!) {
      user(login: $login) {
        login
        name
        avatarUrl
        url
        followers { totalCount }
        following { totalCount }
        repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) {
          totalCount
          nodes {
            name
            description
            url
            homepageUrl
            stargazerCount
            forkCount
            pushedAt
            primaryLanguage { name }
          }
        }
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              description
              url
              homepageUrl
              stargazerCount
              forkCount
              pushedAt
              primaryLanguage { name }
            }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetchWithTimeout('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'nikunjmaheshwari-portfolio',
    },
    body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL failed: ${res.status}`);
  }

  const json = await res.json();
  const user = json?.data?.user;
  if (!user) throw new Error('GitHub GraphQL returned empty user');

  const repoNodes: Array<{
    name: string;
    description: string | null;
    url: string;
    homepageUrl: string | null;
    stargazerCount: number;
    forkCount: number;
    pushedAt: string;
    primaryLanguage: { name: string } | null;
  }> = user.repositories?.nodes ?? [];

  const totalStars = repoNodes.reduce((sum, r) => sum + (r.stargazerCount ?? 0), 0);
  const totalForks = repoNodes.reduce((sum, r) => sum + (r.forkCount ?? 0), 0);

  const allDays: ContributionDay[] = [];
  const weeks: Array<{ contributionDays: Array<{ date: string; contributionCount: number }> }> =
    user.contributionsCollection?.contributionCalendar?.weeks ?? [];
  for (const week of weeks) {
    for (const day of week.contributionDays) {
      allDays.push({
        date: day.date,
        count: day.contributionCount,
        level: levelFromCount(day.contributionCount),
      });
    }
  }

  const streaks = computeStreaks(allDays);
  const heatmap = allDays.slice(-84); // Last 12 weeks

  const pinnedNodes: typeof repoNodes = user.pinnedItems?.nodes ?? [];
  const flagshipSet = new Set(FLAGSHIP_REPOS.map((n) => n.toLowerCase()));
  const selectedRepos =
    pinnedNodes.length > 0
      ? pinnedNodes
      : FLAGSHIP_REPOS.map((name) =>
          repoNodes.find((r) => r.name.toLowerCase() === name.toLowerCase())
        ).filter((r): r is NonNullable<typeof r> => Boolean(r));

  const pinnedRepos: GitHubRepoSummary[] = selectedRepos.slice(0, 6).map((r) => ({
    name: r.name,
    description: r.description ?? 'Open-source engineering project.',
    url: r.url,
    homepage: r.homepageUrl || null,
    stars: r.stargazerCount ?? 0,
    forks: r.forkCount ?? 0,
    language: r.primaryLanguage?.name ?? null,
    pushedAt: r.pushedAt,
    isFlagship: flagshipSet.has(r.name.toLowerCase()),
  }));

  return {
    status: 'success',
    mode: 'graphql',
    profile: {
      login: user.login,
      name: user.name ?? user.login,
      avatarUrl: user.avatarUrl,
      htmlUrl: user.url,
      publicRepos: user.repositories?.totalCount ?? repoNodes.length,
      followers: user.followers?.totalCount ?? 0,
      following: user.following?.totalCount ?? 0,
    },
    stats: {
      totalStars,
      totalForks,
      currentStreakDays: streaks.current,
      longestStreakDays: streaks.longest,
      activeDaysWindow: streaks.activeDays,
      contributionsCount: user.contributionsCollection?.contributionCalendar?.totalContributions ?? 0,
      contributionsLabel: 'Contributions (365d)',
      streakLabel: 'Current Streak',
      topLanguages: buildLanguageStats(
        repoNodes.map((r) => ({ language: r.primaryLanguage?.name ?? null }))
      ),
    },
    pinnedRepos,
    heatmap,
    updatedAt: new Date().toISOString(),
  };
}

async function fetchViaRest(): Promise<GitHubStatsPayload> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'nikunjmaheshwari-portfolio',
  };

  const [userRes, reposRes, eventsRes] = await Promise.all([
    fetchWithTimeout(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
    fetchWithTimeout(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
      { headers }
    ),
    fetchWithTimeout(
      `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100`,
      { headers }
    ),
  ]);

  if (!userRes.ok) {
    throw new Error(`GitHub user API failed: ${userRes.status}`);
  }
  if (!reposRes.ok) {
    throw new Error(`GitHub repos API failed: ${reposRes.status}`);
  }

  const user = (await userRes.json()) as RestUser;
  const allRepos = (await reposRes.json()) as RestRepo[];
  const ownRepos = allRepos.filter((r) => !r.fork);
  const events: RestEvent[] = eventsRes.ok ? ((await eventsRes.json()) as RestEvent[]) : [];

  const totalStars = ownRepos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = ownRepos.reduce((sum, r) => sum + r.forks_count, 0);

  // Build 12-week (84-day) daily activity map from public events
  const dailyCounts = new Map<string, number>();
  let totalPublicEvents = 0;
  for (const ev of events) {
    if (!ev.created_at) continue;
    const key = ev.created_at.slice(0, 10);
    const weight =
      ev.type === 'PushEvent'
        ? ev.payload?.distinct_size ?? ev.payload?.size ?? ev.payload?.commits?.length ?? 1
        : 1;
    const safeWeight = Math.max(1, weight);
    dailyCounts.set(key, (dailyCounts.get(key) ?? 0) + safeWeight);
    totalPublicEvents += safeWeight;
  }

  const today = new Date();
  const heatmap: ContributionDay[] = [];
  for (let i = 83; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const key = formatDateKey(d);
    const count = dailyCounts.get(key) ?? 0;
    heatmap.push({ date: key, count, level: levelFromCount(count) });
  }

  const streaks = computeStreaks(heatmap);

  // Pick flagship curated repos first, then fill up to 6 with highest-star / latest pushed
  const chosen: RestRepo[] = [];
  const used = new Set<string>();
  const flagshipLower = new Set(FLAGSHIP_REPOS.map((f) => f.toLowerCase()));

  for (const name of FLAGSHIP_REPOS) {
    const match = ownRepos.find((r) => r.name.toLowerCase() === name.toLowerCase());
    if (match) {
      chosen.push(match);
      used.add(match.name.toLowerCase());
    }
  }

  const remaining = ownRepos
    .filter((r) => !used.has(r.name.toLowerCase()))
    .sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at));

  for (const repo of remaining) {
    if (chosen.length >= 6) break;
    chosen.push(repo);
  }

  const pinnedRepos: GitHubRepoSummary[] = chosen.map((r) => ({
    name: r.name,
    description: r.description ?? 'Open-source repository.',
    url: r.html_url,
    homepage: r.homepage || null,
    stars: r.stargazers_count,
    forks: r.forks_count,
    language: r.language,
    pushedAt: r.pushed_at,
    isFlagship: flagshipLower.has(r.name.toLowerCase()),
  }));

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
      contributionsCount: totalPublicEvents,
      contributionsLabel: 'Recent Public Activity',
      streakLabel: 'Public Push Streak',
      topLanguages: buildLanguageStats(ownRepos),
    },
    pinnedRepos,
    heatmap,
    updatedAt: new Date().toISOString(),
  };
}

function toMarkdown(payload: GitHubStatsPayload): string {
  const repoLines = payload.pinnedRepos
    .map(
      (r) =>
        `- **${r.name}** (${r.language ?? 'Multi'}) — ${r.stars}★ / ${r.forks} forks — ${r.description} ([GitHub](${r.url}))`
    )
    .join('\n');

  return `# GitHub Telemetry — @${payload.profile.login}

- **Public Repos:** ${payload.profile.publicRepos}
- **Total Stars:** ${payload.stats.totalStars}
- **${payload.stats.streakLabel}:** ${payload.stats.currentStreakDays}d (Best in window: ${payload.stats.longestStreakDays}d)
- **${payload.stats.contributionsLabel}:** ${payload.stats.contributionsCount}
- **Followers:** ${payload.profile.followers}
- **Source Mode:** ${payload.mode.toUpperCase()}

## Highlighted Repositories
${repoLines}
`;
}

export default async function handler(req: Request) {
  const accept = req.headers.get('accept') || '';
  const token =
    typeof process !== 'undefined' ? process.env?.GITHUB_TOKEN?.trim() : undefined;

  try {
    let payload: GitHubStatsPayload;
    if (token) {
      try {
        payload = await fetchViaGraphQL(token);
      } catch {
        payload = await fetchViaRest();
      }
    } else {
      payload = await fetchViaRest();
    }

    const baseHeaders = {
      'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600',
      'Access-Control-Allow-Origin': '*',
      Vary: 'Accept',
    };

    if (accept.includes('text/markdown')) {
      return new Response(toMarkdown(payload), {
        status: 200,
        headers: {
          ...baseHeaders,
          'Content-Type': 'text/markdown; charset=utf-8',
        },
      });
    }

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        ...baseHeaders,
        'Content-Type': 'application/json; charset=utf-8',
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to fetch GitHub telemetry';
    return new Response(
      JSON.stringify({
        error: {
          code: 'github_upstream_error',
          message,
          resolution: `Verify GitHub API availability or visit https://github.com/${GITHUB_USERNAME}.`,
        },
      }),
      {
        status: 502,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'no-store',
        },
      }
    );
  }
}
