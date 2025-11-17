const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');
const { GoogleGenerativeAI } = require('@google/genai');

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

module.exports = {
  data: new SlashCommandBuilder()
    .setName('summarize')
    .setDescription('Summarizes recent messages')
    .addIntegerOption(option =>
      option.setName('count')
        .setDescription('Number of messages to analyze (10-100)')
        .setRequired(false)
        .setMinValue(10)
        .setMaxValue(100)
    ),
  
  async execute(interaction) {
    if (!genAI) {
      const embed = createErrorEmbed('AI service not configured. GEMINI_API_KEY required.');
      return await interaction.reply({ embeds: [embed], ephemeral: true });
    }
    
    await interaction.deferReply();
    
    const count = interaction.options.getInteger('count') || 50;
    
    try {
      const messages = await interaction.channel.messages.fetch({ limit: count });
      const messageText = messages
        .reverse()
        .map(m => `${m.author.username}: ${m.content}`)
        .filter(m => m.length > 10)
        .join('\n');
      
      if (!messageText) {
        const embed = createErrorEmbed('No valid messages to summarize');
        return await interaction.editReply({ embeds: [embed] });
      }
      
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      const prompt = `Summarize the following chat conversation in a concise, bullet-point format:\n\n${messageText.substring(0, 8000)}`;
      const result = await model.generateContent(prompt);
      const summary = result.response.text();
      
      const embed = createTerminalEmbed(
        'CHAT SUMMARY',
        summary.substring(0, 3900),
        [{ name: 'Messages Analyzed', value: String(messages.size) }]
      );
      
      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      const embed = createErrorEmbed(`Summarization failed: ${error.message}`);
      await interaction.editReply({ embeds: [embed] });
    }
  }
};
