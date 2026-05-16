const NEWS_API_KEY = 'c39aa116f393428185813c0960edbc4f';
const GNEWS_API_KEY = 'a0d552a71e03ee35814c19aab327f21b';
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

function normalizeNewsItem(article, category) {
  return {
    id: article.url,
    title: article.title || 'Untitled',
    description: article.description || '',
    thumbnail: article.urlToImage || article.image || `https://picsum.photos/seed/${category}/800/450`,
    source: article.source?.name || 'News',
    url: article.url,
    category,
    timestamp: article.publishedAt,
    isLive: false,
    isFeatured: false,
    stats: { likes: Math.floor(Math.random() * 5000), comments: Math.floor(Math.random() * 500) },
  };
}

export async function fetchNewsByCategory(category) {
  const queryMap = {
    gaming: 'gaming OR video games OR esports',
    entertainment: 'movies OR netflix OR hollywood',
    politics: 'world politics OR government OR election',
    esports: 'esports OR valorant OR cs2 OR tournament',
    youtube: 'youtube creator OR youtuber',
  };

  const query = queryMap[category];
  if (!query) return [];

  try {
    const data = await fetchJson(
      `https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&lang=en&max=5&apikey=${GNEWS_API_KEY}`
    );
    if (!data.articles) return [];
    return data.articles.map(a => normalizeNewsItem(a, category));
  } catch {
    return [];
  }
}

export async function fetchTopHeadlines() {
  try {
    const data = await fetchJson(
      `https://newsapi.org/v2/top-headlines?language=en&pageSize=10&apiKey=${NEWS_API_KEY}`
    );
    if (!data.articles) return [];
    return data.articles
      .filter(a => a.title && a.urlToImage)
      .map(a => normalizeNewsItem(a, 'politics'));
  } catch {
    return [];
  }
}
