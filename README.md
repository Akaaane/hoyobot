# 🎮 HoyoBot — Game Update Notifier

A Discord bot that automatically fetches and posts the latest news for **Honkai: Star Rail** and **Genshin Impact** via slash commands.  
Never miss a patch again 🌟

---

## Features

- 📰 `/news` — fetches and displays news from the last 3 days as rich embeds
- 🎁 `/code` — active redeem codes (ready to extend)
- 🎨 **Color-coded embeds** — blue for Genshin Impact, purple for Honkai: Star Rail
- ⏱️ **3-day filter** — only shows recent articles, no outdated noise
- 🖼️ **Auto image detection** — pulls thumbnails/banners from feed metadata when available
- ⚡ **Slash commands** — registered per guild for instant response

---

## Tech Stack

- **Node.js** — core runtime
- **discord.js v14** — Discord API wrapper
- **JSON feeds** via [c3kay.de](https://feeds.c3kay.de) — Genshin & HSR news sources
- **Railway** — cloud deployment

---

## Project Structure

```
hoyobot/
├── index.js       # Main bot logic
├── .env           # Environment variables (not tracked)
└── .gitignore
```

---

## Setup

### 1. Clone the repository
```bash
git clone https://github.com/Akaaane/hoyobot.git
cd hoyobot
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file at the root:
```
DISCORD_TOKEN=your_discord_token_here
GUILD_ID=your_guild_id_here
CHANNEL_ID=your_channel_id_here
```

### 4. Run locally
```bash
node index.js
```

---

## Slash Commands

| Command | Description |
|---------|-------------|
| `/news` | Displays news from the last 3 days for both games |
| `/code` | Displays active redeem codes *(extendable)* |

---

## Deployment

This bot is designed to run continuously on **Railway**.

1. Push your code to GitHub
2. Connect the repo to a new Railway project
3. Add your environment variables in the Railway dashboard
4. Railway will automatically deploy and keep the bot running

---

## Games supported

| Game | Feed source | Embed color |
|------|-------------|-------------|
| Genshin Impact | feeds.c3kay.de/genshin.json | 🔵 Blue |
| Honkai: Star Rail | feeds.c3kay.de/starrail.json | 🟣 Purple |

---

*Built with 🤍 for the Hoyoverse fandom*
