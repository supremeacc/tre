const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('Shows server details'),
  
  async execute(interaction) {
    const guild = interaction.guild;
    
    const info = [
      `Name: ${guild.name}`,
      `ID: ${guild.id}`,
      `Owner: ${await guild.fetchOwner().then(owner => owner.user.tag)}`,
      `Created: ${guild.createdAt.toDateString()}`,
      `Members: ${guild.memberCount}`,
      `Channels: ${guild.channels.cache.size}`,
      `Roles: ${guild.roles.cache.size}`,
      `Boost Level: ${guild.premiumTier}`,
      `Boosts: ${guild.premiumSubscriptionCount || 0}`
    ].join('\n');
    
    const embed = createTerminalEmbed('SERVER INFORMATION', info);
    await interaction.reply({ embeds: [embed] });
  }
};
