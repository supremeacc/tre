const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Shows user details')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('User to check')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    const user = interaction.options.getUser('user') || interaction.user;
    const member = await interaction.guild.members.fetch(user.id);
    
    const roles = member.roles.cache
      .filter(role => role.id !== interaction.guild.id)
      .map(role => role.name)
      .join(', ') || 'None';
    
    const info = [
      `User: ${user.tag}`,
      `ID: ${user.id}`,
      `Created: ${user.createdAt.toDateString()}`,
      `Joined Server: ${member.joinedAt.toDateString()}`,
      `Roles: ${roles}`,
      `Bot: ${user.bot ? 'Yes' : 'No'}`
    ].join('\n');
    
    const embed = createTerminalEmbed('USER INFORMATION', info);
    await interaction.reply({ embeds: [embed] });
  }
};
