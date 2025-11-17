const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('8ball')
    .setDescription('Ask the magic 8-ball a yes/no question')
    .addStringOption(option =>
      option.setName('question')
        .setDescription('Your question')
        .setRequired(true)
    ),
  
  async execute(interaction) {
    const responses = [
      'Yes - Absolutely',
      'Yes - Most likely',
      'Maybe - Cannot predict now',
      'No - Don\'t count on it',
      'No - Absolutely not',
      'Ask again later',
      'Uncertain - Try again',
      'Positive outlook',
      'Negative outlook',
      'Reply hazy, try again'
    ];
    
    const question = interaction.options.getString('question');
    const answer = responses[Math.floor(Math.random() * responses.length)];
    
    const embed = createTerminalEmbed(
      '8-BALL PREDICTION',
      `Question: ${question}\n\nAnswer: ${answer}`
    );
    
    await interaction.reply({ embeds: [embed] });
  }
};
