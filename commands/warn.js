const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');
const fs = require('fs');
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Warn a user')
    .addUserOption(option => option.setName('user').setDescription('User to warn').setRequired(true))
    .addStringOption(option => option.setName('reason').setDescription('Reason for warning').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  
  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason');
    
    const logs = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'logs.json'), 'utf8'));
    logs.moderation.push({
      type: 'WARN',
      user: user.tag,
      moderator: interaction.user.tag,
      reason,
      timestamp: new Date().toISOString()
    });
    fs.writeFileSync(path.join(__dirname, '..', 'data', 'logs.json'), JSON.stringify(logs, null, 2));
    
    const embed = createTerminalEmbed(
      'USER WARNED',
      `User: ${user.tag}\nModerator: ${interaction.user.tag}\nReason: ${reason}`
    );
    
    await interaction.reply({ embeds: [embed] });
    
    try {
      await user.send(`You have been warned in ${interaction.guild.name}.\nReason: ${reason}`);
    } catch (error) {
      console.log('Could not DM user');
    }
  }
};
