const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');
const { isPremiumUser } = require('../utils/premiumCheck');
const { GoogleGenerativeAI } = require('@google/genai');

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

module.exports = {
  data: new SlashCommandBuilder()
    .setName('aianalyze')
    .setDescription('[PREMIUM] Deep message analysis - tone, sentiment, trends')
    .addIntegerOption(option =>
      option.setName('messages')
        .setDescription('Number of messages to analyze')
        .setRequired(false)
        .setMinValue(20)
        .setMaxValue(200)
    ),
  
  async execute(interaction) {
    if (!isPremiumUser(interaction.user.id, interaction.member)) {
      const embed = createErrorEmbed('Access restricted: Premium feature');
      return await interaction.reply({ embeds: [embed], ephemeral: true });
    }
    
    if (!genAI) {
      const embed = createErrorEmbed('AI service not configured');
      return await interaction.reply({ embeds: [embed], ephemeral: true });
    }
    
    await interaction.deferReply();
    
    const count = interaction.options.getInteger('messages') || 100;
    
    try {
      const messages = await interaction.channel.messages.fetch({ limit: count });
      const messageData = messages.reverse().map(m => ({
        author: m.author.username,
        content: m.content,
        timestamp: m.createdAt.toISOString()
      }));
      
      const messageText = messageData
        .map(m => `${m.author}: ${m.content}`)
        .filter(m => m.length > 5)
        .join('\n');
      
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      const prompt = `Perform a deep analysis of this chat conversation:\n\n${messageText.substring(0, 10000)}\n\nProvide:\n1. Overall Sentiment Score (1-10)\n2. Dominant Tone\n3. Key Topics & Trends\n4. Active vs Passive Engagement\n5. Notable Patterns\n6. Recommendations`;
      
      const result = await model.generateContent(prompt);
      const analysis = result.response.text();
      
      const embed = createTerminalEmbed(
        'DEEP AI ANALYSIS',
        analysis.substring(0, 3900),
        [{ name: 'Data Points', value: String(messages.size) }]
      );
      
      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      const embed = createErrorEmbed(`Analysis failed: ${error.message}`);
      await interaction.editReply({ embeds: [embed] });
    }
  }
};
