const REQUEST_TIMEOUT_MS = 8000;

async function fetchJson(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    return await res.json();
  } finally {
    clearTimeout(timeout);
  }
}

function normalizeF1(race) {
  const driver = race?.Results?.[0]?.Driver;
  const constructor = race?.Results?.[0]?.Constructor;
  if (!driver) return null;
  return {
    id: `f1-${race.round}`,
    title: `${race.raceName} — Winner: ${driver.givenName} ${driver.familyName}`,
    description: `${constructor?.name} takes victory at Round ${race.round} of the Formula 1 season.`,
    thumbnail: `https://picsum.photos/seed/f1${race.round}/800/450`,
    source: 'Formula 1',
    url: 'https://formula1.com',
    category: 'f1',
    timestamp: new Date(race.date).toISOString(),
    isLive: false,
    isFeatured: false,
    stats: { likes: Math.floor(Math.random() * 8000), comments: Math.floor(Math.random() * 800) },
  };
}

function normalizeFootball(event) {
  const home = event?.competitions?.[0]?.competitors?.find(c => c.homeAway === 'home');
  const away = event?.competitions?.[0]?.competitors?.find(c => c.homeAway === 'away');
  if (!home || !away) return null;
  const score = `${home.score ?? 0} - ${away.score ?? 0}`;
  const isLive = event.status?.type?.state === 'in';
  return {
    id: `football-${event.id}`,
    title: `${home.team?.displayName} vs ${away.team?.displayName}`,
    description: `Score: ${score} — ${event.status?.type?.description || 'Premier League'}`,
    thumbnail: `https://picsum.photos/seed/football${event.id}/800/450`,
    source: 'ESPN',
    url: 'https://espn.com',
    category: 'football',
    timestamp: event.date,
    isLive,
    isFeatured: false,
    stats: { likes: Math.floor(Math.random() * 10000), comments: Math.floor(Math.random() * 1000) },
  };
}

function normalizeCricket(event) {
  const home = event?.competitions?.[0]?.competitors?.find(c => c.homeAway === 'home');
  const away = event?.competitions?.[0]?.competitors?.find(c => c.homeAway === 'away');
  if (!home || !away) return null;
  const isLive = event.status?.type?.state === 'in';
  return {
    id: `cricket-${event.id}`,
    title: `${home.team?.displayName} vs ${away.team?.displayName}`,
    description: event.status?.type?.description || 'Cricket match in progress',
    thumbnail: `https://picsum.photos/seed/cricket${event.id}/800/450`,
    source: 'ESPN Cricket',
    url: 'https://espncricinfo.com',
    category: 'cricket',
    timestamp: event.date,
    isLive,
    isFeatured: false,
    stats: { likes: Math.floor(Math.random() * 12000), comments: Math.floor(Math.random() * 1200) },
  };
}

export async function fetchF1Results() {
  try {
    const data = await fetchJson('https://ergast.com/api/f1/current/results.json?limit=5');
    const races = data?.MRData?.RaceTable?.Races || [];
    return races.map(normalizeF1).filter(Boolean);
  } catch {
    return [];
  }
}

export async function fetchFootballScores() {
  try {
    const data = await fetchJson('https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard');
    const events = data?.events || [];
    return events.slice(0, 5).map(normalizeFootball).filter(Boolean);
  } catch {
    return [];
  }
}

export async function fetchCricketScores() {
  try {
    const data = await fetchJson('https://site.api.espn.com/apis/site/v2/sports/cricket/scoreboard');
    const events = data?.events || [];
    return events.slice(0, 5).map(normalizeCricket).filter(Boolean);
  } catch {
    return [];
  }
}
