const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content.startsWith('!announce ')) {

    if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
      return message.reply('ما عندك صلاحية.');
    }

    const msg = message.content.slice(9);

    message.channel.send(`@everyone\n${msg}`);
  }
});

client.login(process.env.TOKEN);
