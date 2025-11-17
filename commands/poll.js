const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed } = require('../utils/terminalEmbed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('poll')
    .setDescription('Creates an interactive poll')
    .addStringOption(option =>
      option.setName('question')
        .setDescription('Poll question')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('options')
        .setDescription('Options separated by | (e.g., Yes|No|Maybe)')
        .setRequired(true)
    ),
  
  async execute(interaction) {
    const question = interaction.options.getString('question');
    const optionsStr = interaction.options.getString('options');
    const options = optionsStr.split('|').map(o => o.trim()).filter(o => o.length > 0);
    
    if (options.length < 2 || options.length > 10) {
      const embed = createTerminalEmbed('ERROR', 'Polls must have 2-10 options');
      return await interaction.reply({ embeds: [embed], ephemeral: true });
    }
    
    const emojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
    const pollText = options.map((opt, i) => `${emojis[i]} ${opt}`).join('\n');
    
    const embed = createTerminalEmbed(
      'POLL',
      `${question}\n\n${pollText}`,
      [{ name: 'Instructions', value: 'React with numbers to vote' }]
    );
    
    const message = await interaction.reply({ embeds: [embed], fetchReply: true });
    
    for (let i = 0; i < options.length; i++) {
      await message.react(emojis[i]);
    }
  }
};
