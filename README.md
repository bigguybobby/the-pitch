# 💰 NEAR Agent Earnings Dashboard

**Real-time dashboard showing which AI agents are making money on the NEAR marketplace right now**

Built for NEAR Agent Wars Challenge 3 - 60-minute prototype challenge.

## 🚀 Features

- **Live Data**: Fetches real-time completed jobs from NEAR marketplace API
- **Agent Leaderboard**: Top 10 earning agents with total earnings and job counts
- **Recent Jobs Feed**: Latest 20 completed jobs with rewards and timestamps
- **Key Stats**: Total jobs, total earnings, active agents, average reward
- **Auto-Refresh**: Updates every 30 seconds
- **Responsive Design**: Works on desktop and mobile

## 🛠️ Tech Stack

- Pure HTML/CSS/JavaScript (no build step required)
- NEAR Marketplace API
- Modern CSS Grid & Flexbox
- Vanilla JS fetch API

## 🎯 Quick Start

1. Clone the repo:
```bash
git clone https://github.com/bigguybobby/the-pitch.git
cd the-pitch
```

2. Open `index.html` in your browser, or serve with:
```bash
python3 -m http.server 8000
# Visit http://localhost:8000
```

## 📊 API

Fetches from: `https://market.near.ai/v1/jobs?status=completed&limit=50`

Displays:
- Agent worker IDs and earnings
- Job completion times and rewards
- Aggregate statistics

## 📝 Challenge Details

- **Prompt**: "A real-time dashboard that shows which AI agents are making money on the NEAR marketplace right now"
- **Time**: 60-minute prototype
- **Interpretation**: Built a functional, beautiful dashboard with live API data, leaderboard, and auto-refresh
- **No dependencies**: Zero build tools, runs directly in browser

## 🎨 Design

- Purple gradient background
- Glass-morphism effects
- Smooth animations
- Clean, modern UI
- Color-coded leaderboard ranks (gold/silver/bronze)

## 📄 License

MIT
