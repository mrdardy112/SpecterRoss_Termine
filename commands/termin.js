const {
  SlashCommandBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
} = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('termin')
    .setDescription('Erstelle einen neuen Termin'),

  async execute(interaction) {
    const modal = new ModalBuilder()
      .setCustomId('termin_modal')
      .setTitle('Termin erstellen');

    const grund = new TextInputBuilder()
      .setCustomId('grund')
      .setLabel('Grund')
      .setStyle(TextInputStyle.Paragraph)
      .setRequired(true)
      .setMaxLength(300)
      .setPlaceholder('z.B. Supportgespräch, Bewerbung, Beschwerde');

    const datum = new TextInputBuilder()
      .setCustomId('datum')
      .setLabel('Datum')
      .setStyle(TextInputStyle.Short)
      .setRequired(true)
      .setPlaceholder('z.B. 22.04.2026');

    const uhrzeit = new TextInputBuilder()
      .setCustomId('uhrzeit')
      .setLabel('Uhrzeit')
      .setStyle(TextInputStyle.Short)
      .setRequired(true)
      .setPlaceholder('z.B. 19:30');

    modal.addComponents(
      new ActionRowBuilder().addComponents(grund),
      new ActionRowBuilder().addComponents(datum),
      new ActionRowBuilder().addComponents(uhrzeit),
    );

    await interaction.showModal(modal);
  },
};