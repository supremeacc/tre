const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('uptime')
    .setDescription('Displays bot uptime'),
  
  async execute(interaction) {
    const uptime = process.uptime();
    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);
    
    const embed = createTerminalEmbed(
      'SYSTEM UPTIME',
      `Days: ${days}\nHours: ${hours}\nMinutes: ${minutes}\nSeconds: ${seconds}\nTotal: ${Math.floor(uptime)}s`
    );
    
    await interaction.reply({ embeds: [embed] });
  }
};
