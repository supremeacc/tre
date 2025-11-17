const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Checks bot latency'),
  
  async execute(interaction) {
    const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
    const latency = sent.createdTimestamp - interaction.createdTimestamp;
    const apiLatency = Math.round(interaction.client.ws.ping);
    
    const embed = createTerminalEmbed(
      'PING DIAGNOSTICS',
      `Roundtrip Latency: ${latency}ms\nWebSocket Latency: ${apiLatency}ms\nStatus: ${latency < 200 ? 'Optimal' : 'Degraded'}`
    );
    
    await interaction.editReply({ content: null, embeds: [embed] });
  }
};
