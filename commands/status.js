const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');
const os = require('os');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('status')
    .setDescription('Displays system information'),
  
  async execute(interaction) {
    const uptime = process.uptime();
    const memUsage = process.memoryUsage();
    const cpuUsage = os.loadavg();
    
    const info = [
      `Platform: ${os.platform()} ${os.arch()}`,
      `Node.js: ${process.version}`,
      `Uptime: ${Math.floor(uptime / 3600)}h ${Math.floor((uptime % 3600) / 60)}m`,
      `Memory: ${Math.round(memUsage.heapUsed / 1024 / 1024)}MB / ${Math.round(memUsage.heapTotal / 1024 / 1024)}MB`,
      `CPU Load: ${cpuUsage.map(load => load.toFixed(2)).join(', ')}`,
      `Servers: ${interaction.client.guilds.cache.size}`,
      `Channels: ${interaction.client.channels.cache.size}`,
      `Commands Loaded: ${interaction.client.commands.size}`
    ].join('\n');
    
    const embed = createTerminalEmbed('SYSTEM STATUS', info);
    await interaction.reply({ embeds: [embed] });
  }
};
