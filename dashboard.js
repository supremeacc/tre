const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.DASHBOARD_PORT || 3000;

app.use(cors());
app.use(express.json());

// Load data files
function loadLogs() {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'logs.json'), 'utf8'));
  } catch (error) {
    return { moderation: [], commands: [], analytics: { totalCommands: 0 } };
  }
}

function loadProfiles() {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, 'profiles.json'), 'utf8'));
  } catch (error) {
    return {};
  }
}

function loadProjectData() {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, 'projectData.json'), 'utf8'));
  } catch (error) {
    return { projects: {}, pendingApplications: {} };
  }
}

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'online',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Get all commands status
app.get('/api/commands', (req, res) => {
  const commands = {
    utility: ['help', 'ping', 'uptime', 'serverinfo', 'userinfo', 'clear', 'status'],
    moderation: ['ban', 'kick', 'warn'],
    ai: ['aiask', 'summarize', 'context', 'quote'],
    premium: ['synapse', 'aianalyze', 'audit', 'dashboardlink', 'premiuminfo'],
    social: ['8ball', 'poll', 'stats', 'rank', 'leaderboard'],
    community: ['setup-bot', 'setup-intro-button', 'edit-profile', 'update_intro', 'deleteintro', 'find_teammate'],
    team: ['setup-apply-button', 'add-teammate', 'project-status', 'project-showcase']
  };
  
  res.json({ commands, total: Object.values(commands).flat().length });
});

// Get moderation logs
app.get('/api/logs', (req, res) => {
  const logs = loadLogs();
  res.json({
    moderation: logs.moderation.slice(-50), // Last 50 entries
    total: logs.moderation.length
  });
});

// Get analytics
app.get('/api/analytics', (req, res) => {
  const logs = loadLogs();
  const profiles = loadProfiles();
  const projects = loadProjectData();
  
  const analytics = {
    totalCommands: logs.analytics.totalCommands || 0,
    moderationActions: logs.moderation.length,
    userProfiles: Object.keys(profiles).length,
    activeProjects: Object.values(projects.projects).filter(p => p.status === 'active').length,
    pendingApplications: Object.keys(projects.pendingApplications).length,
    timestamp: new Date().toISOString()
  };
  
  res.json(analytics);
});

// Get premium user status
app.get('/api/premium/:userId', (req, res) => {
  const { userId } = req.params;
  
  try {
    const premium = JSON.parse(fs.readFileSync(path.join(__dirname, 'config', 'premium.json'), 'utf8'));
    const isPremium = premium.users.includes(userId);
    
    res.json({
      userId,
      premium: isPremium,
      tier: isPremium ? 'PREMIUM' : 'STANDARD'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to check premium status' });
  }
});

// Toggle command (placeholder - would need bot client access)
app.post('/api/toggle/:command', (req, res) => {
  const { command } = req.params;
  const { enabled } = req.body;
  
  // This would need to interact with the bot's command handler
  res.json({
    command,
    enabled: enabled !== undefined ? enabled : true,
    message: 'Command toggle endpoint - requires bot integration'
  });
});

// Get server stats
app.get('/api/stats', (req, res) => {
  const logs = loadLogs();
  const profiles = loadProfiles();
  
  const stats = {
    uptime: Math.floor(process.uptime()),
    memoryUsage: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
    totalProfiles: Object.keys(profiles).length,
    totalModActions: logs.moderation.length,
    commandsExecuted: logs.analytics.totalCommands || 0
  };
  
  res.json(stats);
});

// Start server
function startDashboardServer() {
  app.listen(PORT, () => {
    console.log(`📊 Dashboard API running on port ${PORT}`);
    console.log(`📡 Endpoints available:`);
    console.log(`   GET  /api/health`);
    console.log(`   GET  /api/commands`);
    console.log(`   GET  /api/logs`);
    console.log(`   GET  /api/analytics`);
    console.log(`   GET  /api/premium/:userId`);
    console.log(`   GET  /api/stats`);
    console.log(`   POST /api/toggle/:command`);
  });
}

module.exports = { startDashboardServer };
