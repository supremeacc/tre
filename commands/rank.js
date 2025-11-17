const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rank')
    .setDescription('Shows your rank and XP progress')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('User to check')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    const user = interaction.options.getUser('user') || interaction.user;
    const member = await interaction.guild.members.fetch(user.id);
    
    // Simple rank calculation based on join date and roles
    const daysSinceJoin = Math.floor((Date.now() - member.joinedTimestamp) / (1000 * 60 * 60 * 24));
    const roleCount = member.roles.cache.size - 1; // Exclude @everyone
    const xp = (daysSinceJoin * 10) + (roleCount * 50);
    const level = Math.floor(xp / 100);
    const xpToNext = ((level + 1) * 100) - xp;
    
    const progress = '█'.repeat(Math.floor((xp % 100) / 10)) + '░'.repeat(10 - Math.floor((xp % 100) / 10));
    
    const rankInfo = [
      `User: ${user.tag}`,
      `Level: ${level}`,
      `XP: ${xp}`,
      `Progress: [${progress}]`,
      `XP to Next Level: ${xpToNext}`,
      `Roles: ${roleCount}`,
      `Days in Server: ${daysSinceJoin}`
    ].join('\n');
    
    const embed = createTerminalEmbed('RANK INFORMATION', rankInfo);
    await interaction.reply({ embeds: [embed] });
  }
};
