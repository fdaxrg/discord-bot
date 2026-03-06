const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async message => {
  if (message.author.bot) return;

  if (!message.content.startsWith('!bc')) return;

  const text = message.content.slice(3).trim();
  if (!text) return message.reply("اكتب الرسالة بعد الامر");

  let sent = 0;
  let failed = 0;

  const members = await message.guild.members.fetch();

  members.forEach(async member => {
    if (member.user.bot) return;

    try {
      await member.send(`مرحبا <@${member.id}>\n\n${text}`);
      sent++;
    } catch {
      failed++;
    }
  });

  message.channel.send(`تم ارسال البرودكاست\nنجح: ${sent}\nفشل: ${failed}`);
});

client.login(process.env.TOKEN);