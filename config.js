require('dotenv').config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,
  termineChannelId: process.env.TERMINE_CHANNEL_ID,
  teamRoleId: process.env.TEAM_ROLE_ID,
};