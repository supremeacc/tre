const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');
const { isPremiumUser } = require('../utils/premiumCheck');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('dashboardlink')
    .setDescription('[PREMIUM] Generates personalized dashboard access link'),
  
  async execute(interaction) {
    if (!isPremiumUser(interaction.user.id, interaction.member)) {
      const embed = createErrorEmbed('Access restricted: Premium feature');
      return await interaction.reply({ embeds: [embed], ephemeral: true });
    }
    
    const dashboardUrl = process.env.DASHBOARD_URL || 'http://localhost:3000';
    const token = Buffer.from(`${interaction.user.id}:${Date.now()}`).toString('base64');
    const link = `${dashboardUrl}/auth?token=${token}`;
    
    const embed = createTerminalEmbed(
      'DASHBOARD ACCESS',
      `Your personalized dashboard link:\n${link}\n\nValid for: 24 hours\nExpires: ${new Date(Date.now() + 86400000).toLocaleString()}`
    );
    
    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
};
