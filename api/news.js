export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const { category } = req.query;
  const GNEWS_KEY = 'a0d552a71e03ee35814c19aab327f21b';
  const NEWS_KEY = 'c39aa116f393428185813c0960edbc4f';

  const queryMap = {
    gaming: 'gaming OR video games',
    entertainment: 'movies OR netflix OR hollywood',
    politics: 'world politics OR election',
    esports: 'esports OR valorant OR cs2',
    youtube: 'youtube creator OR youtuber',
  };

  try {
    if (category === 'headlines') {
      const r = await fetch(
        `https://newsapi.org/v2/top-headlines?language=en&pageSize=10&apiKey=${NEWS_KEY}`
      );
      const data = await r.json();
      return res.status(200).json(data);
    }

    const query = queryMap[category] || 'technology';
    const r = await fetch(
      `https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&lang=en&max=5&apikey=${GNEWS_KEY}`
    );
    const data = await r.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
