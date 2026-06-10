require('dotenv').config();

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  SlashCommandBuilder,
  REST,
  Routes
} = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// =========================
// FEEDS
// =========================
const FEEDS = {
  genshin: 'https://feeds.c3kay.de/genshin.json',
  hsr: 'https://feeds.c3kay.de/starrail.json',
};

// =========================
// DATE FILTER (3 DAYS)
// =========================
function isLast3Days(dateString) {
  const now = Date.now();
  const date = new Date(dateString).getTime();

  const diffDays = (now - date) / (1000 * 60 * 60 * 24);

  return diffDays <= 3;
}

// =========================
// FETCH
// =========================
async function fetchNews(game) {
  const res = await fetch(FEEDS[game]);
  const data = await res.json();
  return data.items || [];
}

// =========================
// READY
// =========================
client.once('ready', async () => {

  console.log(`🤖 Logged in as ${client.user.tag}`);

  // =========================
  // SLASH COMMANDS
  // =========================
  const commands = [
    new SlashCommandBuilder()
      .setName('news')
      .setDescription('Afficher les news des 3 derniers jours'),

    new SlashCommandBuilder()
      .setName('code')
      .setDescription('Afficher les codes actifs')
  ].map(c => c.toJSON());

  const rest = new REST({ version: '10' })
    .setToken(process.env.DISCORD_TOKEN);

  await rest.put(
    Routes.applicationGuildCommands(
      client.user.id,
      process.env.GUILD_ID
    ),
    { body: commands }
  );

  console.log("✅ Slash commands OK");
});

// =========================
// INTERACTIONS
// =========================
client.on('interactionCreate', async (i) => {

  if (!i.isChatInputCommand()) return;

  // =========================
  // /news
  // =========================
  if (i.commandName === 'news') {

    await i.reply("🔄 Loading last 3 days news...");

    let embeds = [];

    for (const game of ['genshin', 'hsr']) {

      const news = await fetchNews(game);

      const filtered = news.filter(a => isLast3Days(a.date_published));

      for (const article of filtered) {

        const embed = new EmbedBuilder()
          .setTitle(article.title || "No title")
          .setURL(article.url || "https://hoyoverse.com")
          .setDescription(
            (article.summary || "No description")
              .replace(/<[^>]*>/g, '')
              .slice(0, 3500)
          )
          .setColor(game === 'genshin' ? 0x4A90D9 : 0xAB47BC)
          .setFooter({
            text: game === 'genshin'
              ? "⚙️ Genshin Impact"
              : "🚂 Honkai Star Rail"
          })
          .setTimestamp(new Date(article.date_published));

        const image =
          article.image ||
          article.thumbnail ||
          article.banner ||
          article.enclosure?.url ||
          article.media?.url;

        if (image) embed.setImage(image);

        embeds.push(embed);
      }
    }

    if (embeds.length === 0) {
      return i.editReply("❌ Aucune news sur les 3 derniers jours.");
    }

    await i.editReply({
      content: `📰 ${embeds.length} news trouvées (3 derniers jours)`,
      embeds: embeds.slice(0, 10) // Discord limit safe
    });
  }

  // =========================
  // /code (simple placeholder)
  // =========================
  if (i.commandName === 'code') {
    return i.reply("🎁 Code system ready (tu peux brancher ensuite)");
  }
});

client.login(process.env.DISCORD_TOKEN);