const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');
const { GoogleGenerativeAI } = require('@google/genai');

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

module.exports = {
  data: new SlashCommandBuilder()
    .setName('aiask')
    .setDescription('Ask AI a question')
    .addStringOption(option =>
      option.setName('question')
        .setDescription('Your question')
        .setRequired(true)
    ),
  
  async execute(interaction) {
    if (!genAI) {
      const embed = createErrorEmbed('AI service not configured. GEMINI_API_KEY required.');
      return await interaction.reply({ embeds: [embed], ephemeral: true });
    }
    
    await interaction.deferReply();
    
    const question = interaction.options.getString('question');
    
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      const result = await model.generateContent(question);
      const response = result.response.text();
      
      const embed = createTerminalEmbed(
        'AI RESPONSE',
        response.substring(0, 3900),
        [{ name: 'Query', value: question.substring(0, 500) }]
      );
      
      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      const embed = createErrorEmbed(`AI query failed: ${error.message}`);
      await interaction.editReply({ embeds: [embed] });
    }
  }
};
