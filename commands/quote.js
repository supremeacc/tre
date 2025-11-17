const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');
const { GoogleGenerativeAI } = require('@google/genai');

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

module.exports = {
  data: new SlashCommandBuilder()
    .setName('quote')
    .setDescription('Generates a motivational quote'),
  
  async execute(interaction) {
    if (!genAI) {
      const fallbackQuotes = [
        "Every expert was once a beginner.",
        "Progress over perfection.",
        "Code is poetry written in logic.",
        "The only way to do great work is to love what you do.",
        "Innovation distinguishes between a leader and a follower."
      ];
      const quote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
      const embed = createTerminalEmbed('DAILY QUOTE', quote);
      return await interaction.reply({ embeds: [embed] });
    }
    
    await interaction.deferReply();
    
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      const result = await model.generateContent('Generate one short, powerful motivational quote about technology, coding, or personal growth. Just the quote, no attribution.');
      const quote = result.response.text();
      
      const embed = createTerminalEmbed('AI-GENERATED QUOTE', quote);
      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      const embed = createErrorEmbed(`Quote generation failed: ${error.message}`);
      await interaction.editReply({ embeds: [embed] });
    }
  }
};
