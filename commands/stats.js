const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');
const fs = require('fs');
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('stats')
    .setDescription('Shows live user and server analytics'),
  
  async execute(interaction) {
    const guild = interaction.guild;
    
    try {
      const logs = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'logs.json'), 'utf8'));
      
      const totalBans = logs.moderation.filter(l => l.type === 'BAN').length;
      const totalKicks = logs.moderation.filter(l => l.type === 'KICK').length;
      const totalWarns = logs.moderation.filter(l => l.type === 'WARN').length;
      
      const stats = [
        `Total Members: ${guild.memberCount}`,
        `Channels: ${guild.channels.cache.size}`,
        `Roles: ${guild.roles.cache.size}`,
        `Boost Level: ${guild.premiumTier}`,
        ``,
        `Moderation Stats:`,
        `Bans: ${totalBans}`,
        `Kicks: ${totalKicks}`,
        `Warnings: ${totalWarns}`,
        ``,
        `Commands Executed: ${logs.analytics.totalCommands || 0}`
      ].join('\n');
      
      const embed = createTerminalEmbed('SERVER ANALYTICS', stats);
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      const embed = createTerminalEmbed(
        'SERVER ANALYTICS',
        `Total Members: ${guild.memberCount}\nChannels: ${guild.channels.cache.size}\nRoles: ${guild.roles.cache.size}`
      );
      await interaction.reply({ embeds: [embed] });
    }
  }
};
