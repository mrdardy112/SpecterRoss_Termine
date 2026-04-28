const fs = require('fs');
const path = require('path');
const {
  Client,
  GatewayIntentBits,
  Collection,
  Events,
} = require('discord.js');
const config = require('./config');
const db = require('./utils/database');
const { buildTerminEmbed, buildTerminButtons } = require('./utils/embeds');

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.commands = new Collection();
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  client.commands.set(command.data.name, command);
}

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Bot online als ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (interaction.isChatInputCommand()) {
    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(error);
      const payload = { content: 'Beim Ausführen des Commands ist ein Fehler aufgetreten.', ephemeral: true };
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(payload);
      } else {
        await interaction.reply(payload);
      }
    }
    return;
  }

  if (interaction.isModalSubmit() && interaction.customId === 'termin_modal') {
    const grund = interaction.fields.getTextInputValue('grund').trim();
    const datum = interaction.fields.getTextInputValue('datum').trim();
    const uhrzeit = interaction.fields.getTextInputValue('uhrzeit').trim();

    const result = db.insertTermin.run({
      guild_id: interaction.guildId,
      channel_message_id: null,
      player_id: interaction.user.id,
      player_tag: interaction.user.tag,
      grund,
      datum,
      uhrzeit,
      status: 'offen',
      erstellt_am: new Date().toISOString(),
    });

    const termin = db.getTerminById.get(result.lastInsertRowid);
    const channel = await interaction.client.channels.fetch(config.termineChannelId);

    const message = await channel.send({
      content: `Neuer Termin von <@${interaction.user.id}>`,
      embeds: [buildTerminEmbed(termin)],
      components: [buildTerminButtons(termin.id, false, false)],
    });

    db.setMessageId.run(message.id, termin.id);

    await interaction.reply({
      content: `Dein Termin wurde erstellt und in <#${config.termineChannelId}> eingetragen.`,
      ephemeral: true,
    });
    return;
  }

  if (interaction.isButton()) {
    const [prefix, action, id] = interaction.customId.split('_');
    if (prefix !== 'termin' || !id) return;

    const termin = db.getTerminById.get(Number(id));
    if (!termin) {
      await interaction.reply({ content: 'Dieser Termin wurde nicht gefunden.', ephemeral: true });
      return;
    }

    const isTeamler = interaction.member.roles.cache.has(config.teamRoleId);
    if (!isTeamler) {
      await interaction.reply({ content: 'Nur Teamler dürfen diese Aktion ausführen.', ephemeral: true });
      return;
    }

    if (action === 'claim') {
      if (termin.status !== 'offen') {
        await interaction.reply({ content: 'Dieser Termin ist bereits vergeben.', ephemeral: true });
        return;
      }

      db.assignTermin.run(interaction.user.id, interaction.user.tag, new Date().toISOString(), termin.id);
      const updated = db.getTerminById.get(termin.id);

      await interaction.update({
        embeds: [buildTerminEmbed(updated)],
        components: [buildTerminButtons(updated.id, true, false)],
      });
      return;
    }

    if (action === 'done') {
      if (termin.teamler_id !== interaction.user.id) {
        await interaction.reply({ content: 'Nur der zugewiesene Teamler kann den Termin abschließen.', ephemeral: true });
        return;
      }

      db.closeTermin.run(termin.id);
      const updated = db.getTerminById.get(termin.id);

      await interaction.update({
        embeds: [buildTerminEmbed(updated)],
        components: [buildTerminButtons(updated.id, true, true)],
      });
    }
  }
});

client.login(config.token);