function normalizeNewsItem(article, category) {
  return {
    id: article.url,
    title: article.title || 'Untitled',
    description: article.description || '',
    thumbnail: article.urlToImage || article.image || `https://picsum.photos/seed/${category}${Math.random()}/800/450`,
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
  try {
    const res = await fetch(`/api/news?category=${category}`);
    const data = await res.json();
    if (!data.articles) return [];
    return data.articles
      .filter(a => a.title && a.title !== '[Removed]')
      .map(a => normalizeNewsItem(a, category));
  } catch {
    return [];
  }
}

export async function fetchTopHeadlines() {
  try {
    const res = await fetch('/api/news?category=headlines');
    const data = await res.json();
    if (!data.articles) return [];
    return data.articles
      .filter(a => a.title && a.urlToImage && a.title !== '[Removed]')
      .map(a => normalizeNewsItem(a, 'politics'));
  } catch {
    return [];
  }
}
