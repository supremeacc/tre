const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');
const fs = require('fs');
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick a user from the server')
    .addUserOption(option => option.setName('user').setDescription('User to kick').setRequired(true))
    .addStringOption(option => option.setName('reason').setDescription('Reason for kick').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  
  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const member = await interaction.guild.members.fetch(user.id);
    const reason = interaction.options.getString('reason') || 'No reason provided';
    
    try {
      await member.kick(reason);
      
      const logs = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'logs.json'), 'utf8'));
      logs.moderation.push({
        type: 'KICK',
        user: user.tag,
        moderator: interaction.user.tag,
        reason,
        timestamp: new Date().toISOString()
      });
      fs.writeFileSync(path.join(__dirname, '..', 'data', 'logs.json'), JSON.stringify(logs, null, 2));
      
      const embed = createTerminalEmbed(
        'USER KICKED',
        `User: ${user.tag}\nModerator: ${interaction.user.tag}\nReason: ${reason}`
      );
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      const embed = createErrorEmbed(`Failed to kick user: ${error.message}`);
      await interaction.reply({ embeds: [embed], ephemeral: true });
    }
  }
};
