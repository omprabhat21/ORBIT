<div align="center">

# ⬤ Orbit
### Your interests. One place.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-orbit--beryl--zeta.vercel.app-6c63ff?style=for-the-badge&logo=vercel)](https://orbit-beryl-zeta.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-omprabhat21%2FORBIT-181717?style=for-the-badge&logo=github)](https://github.com/omprabhat21/ORBIT)

</div>

---

## What is Orbit?

Orbit is a personalized interest aggregation dashboard that pulls live updates from sports, gaming, news, and entertainment into one clean unified feed — so you stop switching between 10 different apps.

Built as an alternative to mindless social media scrolling. Follow what actually matters to you.

---

## Features

- 🎯 **Personalized Feed** — select your interests on first launch, feed adapts to you
- ⚽ **Live Sports Scores** — real-time football, cricket, and F1 data via ESPN and Ergast
- 📰 **Real News** — live articles from NewsAPI and GNews across all categories
- 🔖 **Bookmarks** — save articles to read later, persisted locally
- 🔥 **Trending Section** — top topics across all your interests
- 📋 **What You Missed Today** — daily summary of major updates
- 🔄 **Auto Refresh** — feed updates every 15 minutes automatically
- 📱 **Mobile Responsive** — works perfectly on any device

---

## Categories

| Category | Source |
|---|---|
| ⚽ Football | ESPN live scores |
| 🏏 Cricket | ESPN live scores |
| 🏎️ Formula 1 | Ergast API |
| 🎮 Gaming | GNews |
| 📺 YouTube | GNews |
| 🎬 Entertainment | GNews |
| 🗳️ Politics | NewsAPI |
| 🎯 Esports | GNews |

---

## Tech Stack

**Frontend**
- React 18 + Vite
- Tailwind CSS
- React Router v6
- Lucide React
- date-fns

**Backend**
- Vercel Serverless Functions
- NewsAPI
- GNews API
- ESPN Public API
- Ergast F1 API

**Deployment**
- Vercel + GitHub CI/CD

---

## Getting Started

```bash
git clone https://github.com/omprabhat21/ORBIT.git
cd ORBIT
npm install
npm run dev
```

Open http://localhost:3000

---

## Project Structure

orbit/
├── api/
│ ├── news.js # NewsAPI + GNews proxy
│ └── sports.js # ESPN + Ergast proxy
├── src/
│ ├── components/
│ │ ├── feed/
│ │ ├── layout/
│ │ ├── onboarding/
│ │ ├── trending/
│ │ └── ui/
│ ├── context/
│ ├── data/
│ ├── hooks/
│ ├── pages/
│ └── services/


---

## Roadmap

- [x] Phase 1 — React UI with static data
- [x] Phase 2 — Live API integrations + Vercel serverless proxy
- [ ] Phase 3 — Reddit integration
- [ ] Phase 4 — Follow specific teams and creators
- [ ] Phase 5 — MongoDB + user accounts
- [ ] Phase 6 — AI daily summaries

---

## Why I Built This

I wanted to stop mindlessly scrolling Instagram and instead have one place that shows me things I actually care about — cricket scores, F1 results, gaming news, and what's happening in the world. Orbit is that place.

---

## Author

**Om Prabhat**
- GitHub: [@omprabhat21](https://github.com/omprabhat21)
- Live: [orbit-beryl-zeta.vercel.app](https://orbit-beryl-zeta.vercel.app)

---

<div align="center">
Built with ❤️ by Om Prabhat
</div>
