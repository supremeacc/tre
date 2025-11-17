const { SlashCommandBuilder } = require('discord.js');
const { createTerminalEmbed, createErrorEmbed } = require('../utils/terminalEmbed');
const { isPremiumUser } = require('../utils/premiumCheck');
const { GoogleGenerativeAI } = require('@google/genai');

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

module.exports = {
  data: new SlashCommandBuilder()
    .setName('synapse')
    .setDescription('[PREMIUM] Advanced contextual AI chat')
    .addStringOption(option =>
      option.setName('query')
        .setDescription('Your query')
        .setRequired(true)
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
    
    const query = interaction.options.getString('query');
    
    try {
      // Get recent context
      const messages = await interaction.channel.messages.fetch({ limit: 10 });
      const context = messages
        .reverse()
        .map(m => `${m.author.username}: ${m.content}`)
        .join('\n');
      
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      const prompt = `You are Synapse, an advanced AI assistant. Given this recent chat context:\n${context}\n\nUser query: ${query}\n\nProvide a detailed, contextual response.`;
      const result = await model.generateContent(prompt);
      const response = result.response.text();
      
      const embed = createTerminalEmbed(
        'SYNAPSE AI',
        response.substring(0, 3900)
      );
      
      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      const embed = createErrorEmbed(`Synapse failed: ${error.message}`);
      await interaction.editReply({ embeds: [embed] });
    }
  }
};
