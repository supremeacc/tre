const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');
const { isPremiumUser } = require('../utils/premiumCheck');
const fs = require('fs');
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('audit')
    .setDescription('[PREMIUM] Full moderation audit for a user')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('User to audit')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  
  async execute(interaction) {
    if (!isPremiumUser(interaction.user.id, interaction.member)) {
      const embed = createErrorEmbed('Access restricted: Premium feature');
      return await interaction.reply({ embeds: [embed], ephemeral: true });
    }
    
    const user = interaction.options.getUser('user');
    
    try {
      const logs = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'logs.json'), 'utf8'));
      const userLogs = logs.moderation.filter(log => log.user === user.tag);
      
      if (userLogs.length === 0) {
        const embed = createTerminalEmbed('AUDIT REPORT', `No moderation history for ${user.tag}`);
        return await interaction.reply({ embeds: [embed], ephemeral: true });
      }
      
      const report = userLogs.map((log, i) => 
        `${i + 1}. ${log.type} - ${log.reason}\n   By: ${log.moderator}\n   Date: ${new Date(log.timestamp).toLocaleString()}`
      ).join('\n\n');
      
      const embed = createTerminalEmbed(
        `AUDIT REPORT: ${user.tag}`,
        report.substring(0, 3900),
        [{ name: 'Total Incidents', value: String(userLogs.length) }]
      );
      
      await interaction.reply({ embeds: [embed], ephemeral: true });
    } catch (error) {
      const embed = createErrorEmbed(`Audit failed: ${error.message}`);
      await interaction.reply({ embeds: [embed], ephemeral: true });
    }
  }
};
