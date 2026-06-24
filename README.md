# 🎮 HoyoBot — Game Update Notifier

A Discord bot that automatically posts update notifications for **Honkai: Star Rail** and **Genshin Impact** in a dedicated channel.  
Never miss a patch again 🌟

---

## Features

- 🔔 **Automatic update notifications** — detects new game updates and posts them instantly
- 📡 **RSS/JSON feed monitoring** — polls official sources for Honkai: Star Rail and Genshin Impact
- ⏱️ **Scheduled checks** — runs on a cron schedule to stay up to date
- 📢 **Dedicated channel posting** — delivers notifications to a configured Discord channel

---

## Tech Stack

- **Node.js** — core runtime
- **discord.js** — Discord API wrapper
- **node-cron** — scheduled task runner
- **RSS/JSON feeds** — official Hoyoverse update sources
- **Railway** — cloud deployment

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
CHANNEL_ID=your_channel_id_here
GUILD_ID=your_guild_id_here
```

### 4. Run locally
```bash
node index.js
```

---

## Deployment

This bot is designed to run continuously on **Railway**.

1. Push your code to GitHub
2. Connect the repo to a new Railway project
3. Add your environment variables in the Railway dashboard
4. Railway will automatically deploy and keep the bot running

---

## Games supported

| Game | Source |
|------|--------|
| Honkai: Star Rail | RSS / JSON feed |
| Genshin Impact | RSS / JSON feed |

---

*Built with 🤍 for the Hoyoverse fandom*
