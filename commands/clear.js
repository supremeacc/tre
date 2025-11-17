const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Clears messages from the channel')
    .addIntegerOption(option =>
      option.setName('amount')
        .setDescription('Number of messages to delete (1-100)')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  
  async execute(interaction) {
    const amount = interaction.options.getInteger('amount');
    
    try {
      const messages = await interaction.channel.messages.fetch({ limit: amount });
      await interaction.channel.bulkDelete(messages, true);
      
      const embed = createTerminalEmbed(
        'MESSAGES CLEARED',
        `Deleted: ${messages.size} messages\nChannel: ${interaction.channel.name}`
      );
      
      const reply = await interaction.reply({ embeds: [embed], fetchReply: true });
      setTimeout(() => reply.delete().catch(() => {}), 5000);
    } catch (error) {
      const embed = createErrorEmbed(`Failed to clear messages: ${error.message}`);
      await interaction.reply({ embeds: [embed], ephemeral: true });
    }
  }
};
