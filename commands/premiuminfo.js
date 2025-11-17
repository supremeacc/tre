const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');
const { isPremiumUser } = require('../utils/premiumCheck');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('premiuminfo')
    .setDescription('Shows premium tier information'),
  
  async execute(interaction) {
    const member = interaction.member;
    const isPremium = isPremiumUser(interaction.user.id, member);
    
    const features = [
      '/aianalyze - Deep message analysis',
      '/autopost - Schedule automatic posting',
      '/synapse - Advanced contextual AI chat',
      '/audit - Full moderation audit',
      '/tracker - Track member activity',
      '/notifyme - Keyword alerts',
      '/schedule - Event scheduler',
      '/insight - Weekly AI insights',
      '/vault - Secure storage',
      '/dashboardlink - Dashboard access',
      '/airole - Auto role assignment'
    ];
    
    const status = isPremium ? '✓ PREMIUM ACCESS GRANTED' : '✗ STANDARD TIER';
    const info = `Status: ${status}\n\nPremium Features:\n${features.join('\n')}`;
    
    const embed = createTerminalEmbed('PREMIUM TIER INFO', info);
    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
};
