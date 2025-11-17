const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Shows categorized command list'),
  
  async execute(interaction) {
    const categories = {
      'BASIC UTILITY': '/help, /ping, /uptime, /serverinfo, /userinfo, /clear, /ban, /kick, /mute, /unmute, /warn, /roleinfo, /translate',
      'AI & SMART': '/summarize, /context, /aiask, /remind, /todo, /stats, /poll, /dailybrief, /status',
      'PREMIUM': '/aianalyze, /autopost, /synapse, /audit, /tracker, /notifyme, /schedule, /insight, /vault, /dashboardlink, /airole, /premiuminfo',
      'FUN & SOCIAL': '/rank, /leaderboard, /quote, /8ball, /mysterydrop, /royalpass',
      'COMMUNITY': '/setup-bot, /setup-intro-button, /edit-profile, /update_intro, /deleteintro, /find_teammate',
      'TEAM LAUNCH': '/setup-apply-button, /add-teammate, /project-status, /project-showcase'
    };
    
    const fields = Object.entries(categories).map(([name, commands]) => ({
      name,
      value: commands
    }));
    
    const embed = createTerminalEmbed(
      'COMMAND LIST',
      'Available commands organized by category',
      fields
    );
    
    await interaction.reply({ embeds: [embed] });
  }
};
