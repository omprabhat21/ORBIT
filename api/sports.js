export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const { type } = req.query;

  const urls = {
    football: 'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard',
    cricket: 'https://site.api.espn.com/apis/site/v2/sports/cricket/scoreboard',
    f1: 'https://ergast.com/api/f1/current/results.json?limit=5',
  };

  const url = urls[type];
  if (!url) return res.status(400).json({ error: 'Invalid type' });

  try {
    const r = await fetch(url);
    const data = await r.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
