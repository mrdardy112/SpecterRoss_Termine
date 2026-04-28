const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const db = require('../utils/database');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('termine')
    .setDescription('Zeigt offene und zugewiesene Termine an'),

  async execute(interaction) {
    const rows = db.listOpenTermine.all(interaction.guildId);

    if (!rows.length) {
      await interaction.reply({ content: 'Es gibt aktuell keine offenen Termine.', ephemeral: true });
      return;
    }

    const lines = rows.slice(0, 20).map((t) => {
      const teamler = t.teamler_id ? `<@${t.teamler_id}>` : '—';
      return `**#${t.id}** | <@${t.player_id}> | ${t.grund} | ${t.datum} | ${t.uhrzeit} | ${teamler} | ${t.status}`;
    });

    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('Terminübersicht')
      .setDescription(lines.join('\n'));

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};