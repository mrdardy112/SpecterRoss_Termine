const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

function statusLabel(status) {
  if (status === 'zugewiesen') return 'Zugewiesen';
  if (status === 'erledigt') return 'Erledigt';
  return 'Offen';
}

function buildTerminEmbed(termin) {
  return new EmbedBuilder()
    .setColor(termin.status === 'offen' ? 0x5865F2 : termin.status === 'zugewiesen' ? 0x57F287 : 0x747F8D)
    .setTitle(`Termin #${termin.id}`)
    .addFields(
      { name: 'Spieler', value: `<@${termin.player_id}>`, inline: true },
      { name: 'Grund', value: termin.grund, inline: true },
      { name: 'Datum', value: termin.datum, inline: true },
      { name: 'Uhrzeit', value: termin.uhrzeit, inline: true },
      { name: 'Teamler', value: termin.teamler_id ? `<@${termin.teamler_id}>` : 'Noch nicht zugewiesen', inline: true },
      { name: 'Status', value: statusLabel(termin.status), inline: true },
    )
    .setFooter({ text: `Erstellt von ${termin.player_tag}` })
    .setTimestamp(new Date(termin.erstellt_am));
}

function buildTerminButtons(terminId, assigned = false, done = false) {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId(`termin_claim_${terminId}`)
      .setLabel('Termin annehmen')
      .setStyle(ButtonStyle.Success)
      .setDisabled(assigned || done),
    new ButtonBuilder()
      .setCustomId(`termin_done_${terminId}`)
      .setLabel('Erledigt')
      .setStyle(ButtonStyle.Secondary)
      .setDisabled(!assigned || done),
  );
}

module.exports = {
  buildTerminEmbed,
  buildTerminButtons,
};