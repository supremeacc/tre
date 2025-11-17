const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');
const { GoogleGenerativeAI } = require('@google/genai');

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

module.exports = {
  data: new SlashCommandBuilder()
    .setName('context')
    .setDescription('Analyzes mood and sentiment of recent chat'),
  
  async execute(interaction) {
    if (!genAI) {
      const embed = createErrorEmbed('AI service not configured');
      return await interaction.reply({ embeds: [embed], ephemeral: true });
    }
    
    await interaction.deferReply();
    
    try {
      const messages = await interaction.channel.messages.fetch({ limit: 30 });
      const messageText = messages
        .reverse()
        .map(m => m.content)
        .filter(m => m.length > 5)
        .join('\n');
      
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      const prompt = `Analyze the sentiment and mood of this chat conversation. Provide: Overall Mood, Sentiment Score (1-10), Key Topics, Tone.\n\n${messageText.substring(0, 6000)}`;
      const result = await model.generateContent(prompt);
      const analysis = result.response.text();
      
      const embed = createTerminalEmbed('SENTIMENT ANALYSIS', analysis.substring(0, 3900));
      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      const embed = createErrorEmbed(`Analysis failed: ${error.message}`);
      await interaction.editReply({ embeds: [embed] });
    }
  }
};
