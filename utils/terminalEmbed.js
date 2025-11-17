const { EmbedBuilder } = require('discord.js');

function createTerminalEmbed(title, description, fields = []) {
  const embed = new EmbedBuilder()
    .setColor(0x000000)
    .setTitle(`> ${title}`)
    .setDescription(`\`\`\`\n${description}\n\`\`\``)
    .setTimestamp()
    .setFooter({ text: 'SYSTEM.TERMINAL' });
  
  if (fields && fields.length > 0) {
    fields.forEach(field => {
      embed.addFields({
        name: `> ${field.name}`,
        value: `\`\`\`\n${field.value}\n\`\`\``,
        inline: field.inline || false
      });
    });
  }
  
  return embed;
}

function createSuccessEmbed(message) {
  return createTerminalEmbed('COMMAND EXECUTED', `✓ ${message}`);
}

function createErrorEmbed(message) {
  return createTerminalEmbed('ERROR', `✗ ${message}`);
}

function createInfoEmbed(title, info) {
  return createTerminalEmbed(title, info);
}

module.exports = {
  createTerminalEmbed,
  createSuccessEmbed,
  createErrorEmbed,
  createInfoEmbed
};
