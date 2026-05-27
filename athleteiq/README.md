# ⚡ AthleteIQ — AI Sports Science Coach

A full-stack AI-powered sports science web app built with React + Vite, using the Claude API for all intelligent analysis.

## Features

| Module | Description |
|---|---|
| 🔬 Performance Analyzer | Input sport, position, speed, stamina, strength → AI breakdown |
| 🦵 Injury Risk Predictor | Input pain points, sleep, hydration → risk assessment + protocol |
| 📅 Training Plan Builder | Get a full week-by-week periodized training plan |
| 🥗 Nutrition Intelligence | Daily meal plan optimized for your sport and body |
| 📈 Progress Tracker | Log weekly stats → visual charts + AI commentary |

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Anthropic API key

Open `src/utils/claude.js` and replace the placeholder:

```js
"x-api-key": "YOUR_ANTHROPIC_API_KEY_HERE",
```

> ⚠️ Never commit your API key. For production, move this to a backend proxy.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
athleteiq/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx               # Root layout + routing
│   ├── styles/
│   │   └── global.css        # All CSS variables & global styles
│   ├── utils/
│   │   ├── claude.js         # Claude API streaming helper
│   │   └── constants.js      # Sports, positions, shared data
│   ├── hooks/
│   │   └── useClaude.js      # Custom hook for AI calls
│   ├── components/
│   │   ├── Sidebar.jsx       # Navigation sidebar
│   │   └── AIResult.jsx      # Streaming AI response display
│   └── pages/
│       ├── Dashboard.jsx     # Overview + charts
│       ├── Analyzer.jsx      # Performance analyzer
│       ├── InjuryPredictor.jsx
│       ├── TrainingPlan.jsx
│       ├── Nutrition.jsx
│       └── Progress.jsx      # Progress tracker with localStorage
```

## Tech Stack

- **Frontend** — React 18 + Vite
- **Charts** — Recharts
- **AI** — Anthropic Claude API (claude-sonnet-4)
- **Styling** — Plain CSS with CSS variables (dark theme)
- **Fonts** — Bebas Neue + DM Sans (Google Fonts)

## Deployment

```bash
npm run build
```

Deploy the `dist/` folder to Vercel, Netlify, or any static host.

> For production, move the Claude API call to a backend (Node/Express) to keep your API key secret.
