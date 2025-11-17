const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('leaderboard')
    .setDescription('Displays top members'),
  
  async execute(interaction) {
    await interaction.deferReply();
    
    try {
      const members = await interaction.guild.members.fetch();
      
      const memberData = members
        .filter(m => !m.user.bot)
        .map(member => {
          const daysSinceJoin = Math.floor((Date.now() - member.joinedTimestamp) / (1000 * 60 * 60 * 24));
          const roleCount = member.roles.cache.size - 1;
          const xp = (daysSinceJoin * 10) + (roleCount * 50);
          const level = Math.floor(xp / 100);
          
          return {
            user: member.user.tag,
            level,
            xp
          };
        })
        .sort((a, b) => b.xp - a.xp)
        .slice(0, 10);
      
      const leaderboard = memberData
        .map((data, i) => `${i + 1}. ${data.user} - Level ${data.level} (${data.xp} XP)`)
        .join('\n');
      
      const embed = createTerminalEmbed('LEADERBOARD', leaderboard);
      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      const embed = createTerminalEmbed('ERROR', 'Failed to fetch leaderboard');
      await interaction.editReply({ embeds: [embed] });
    }
  }
};
