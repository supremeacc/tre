const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');
const fs = require('fs');
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban a user from the server')
    .addUserOption(option => option.setName('user').setDescription('User to ban').setRequired(true))
    .addStringOption(option => option.setName('reason').setDescription('Reason for ban').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  
  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason') || 'No reason provided';
    
    try {
      await interaction.guild.members.ban(user, { reason });
      
      // Log to file
      const logs = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'logs.json'), 'utf8'));
      logs.moderation.push({
        type: 'BAN',
        user: user.tag,
        moderator: interaction.user.tag,
        reason,
        timestamp: new Date().toISOString()
      });
      fs.writeFileSync(path.join(__dirname, '..', 'data', 'logs.json'), JSON.stringify(logs, null, 2));
      
      const embed = createTerminalEmbed(
        'USER BANNED',
        `User: ${user.tag}\nModerator: ${interaction.user.tag}\nReason: ${reason}`
      );
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      const embed = createErrorEmbed(`Failed to ban user: ${error.message}`);
      await interaction.reply({ embeds: [embed], ephemeral: true });
    }
  }
};
