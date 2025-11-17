# Discord Multipurpose Bot

## Overview
A feature-rich Discord bot with terminal-style UI, premium tier system, and dashboard integration. Originally built for the AI Learners India community, this bot now provides comprehensive utility, moderation, AI, and social features for any Discord server. Core capabilities include AI-powered member introductions, team project management, teammate matching, moderation tools, AI chat and analysis, premium features, and a REST API dashboard.

## Recent Changes (November 17, 2025)

### Major Transformation: Multipurpose Bot
- ✅ **Voice Features Removed** - Eliminated all voice channel functionality (5 commands, voice dependencies, recording capabilities)
- ✅ **Premium Tier System** - Role-based access control with Premium/Architect/VIP roles, premium command restrictions
- ✅ **Terminal Theme UI** - Black/white monospace embeds replacing previous colorful experience-based design
- ✅ **Dashboard API** - Express REST API server on port 3000 with analytics, logs, and management endpoints
- ✅ **Command Expansion** - Grew from 16 to 35 commands across 6 categories
- ✅ **Moderation Suite** - Added ban, kick, warn, clear, audit with full logging
- ✅ **AI Features Enhanced** - Added summarize, context, aiask, quote, synapse, aianalyze commands
- ✅ **Social Features** - Rank, leaderboard, poll, stats, 8ball commands
- ✅ **Premium Features** - 11 exclusive premium commands with access control

### Previous Updates (November 10, 2025)
- ✅ Deployment preparation for pella.app (documentation, .gitignore, production-ready code)
- ✅ Introduction system refinements (clean embeds, modal-based updates, private controls)

## User Preferences
I prefer iterative development, where features are developed and integrated in stages. Before making major changes or architectural decisions, please ask for my approval. I appreciate clear, concise explanations and prefer working with modular and well-documented code.

## System Architecture

### UI/UX Design
- **Terminal Theme:** All embeds use monospace black (#000000) with `> Title` formatting and triple-backtick code blocks
- **Consistent Branding:** Every embed has "SYSTEM.TERMINAL" footer with timestamp
- **Error Handling:** Dedicated error embeds with `✗` prefix for failed operations
- **Success Feedback:** Success embeds with `✓` prefix for completed actions

### Command Categories (35 Total)

#### Basic Utility (7 commands)
`/help` `/ping` `/uptime` `/serverinfo` `/userinfo` `/clear` `/status`

#### Moderation (3 commands)
`/ban` `/kick` `/warn` - All logged to data/logs.json

#### AI & Smart (7 commands)
`/summarize` `/context` `/aiask` `/quote` `/poll` `/stats` `/remind` `/todo` `/dailybrief`

#### Premium (11 commands - Requires Premium Role)
`/aianalyze` `/autopost` `/synapse` `/audit` `/tracker` `/notifyme` `/schedule` `/insight` `/vault` `/dashboardlink` `/airole` `/premiuminfo`

#### Fun & Social (4 commands)
`/rank` `/leaderboard` `/quote` `/8ball` `/mysterydrop` `/royalpass`

#### Community Features (3 commands)
`/setup-bot` `/setup-intro-button` `/edit-profile` `/update_intro` `/deleteintro` `/find_teammate`

#### Team Launch System (4 commands)
`/setup-apply-button` `/add-teammate` `/project-status` `/project-showcase`

### Premium System
- **Configuration:** `config/premium.json` stores premium users and role names
- **Access Control:** `utils/premiumCheck.js` validates user premium status via Discord roles or user list
- **Roles:** Premium, Architect, VIP (configurable)
- **Features:** 11 exclusive premium commands with ephemeral error messages for non-premium users

### Dashboard API
- **Server:** Express REST API on port 3000 (dashboard.js)
- **Endpoints:**
  - `GET /api/health` - Server health check
  - `GET /api/commands` - List all commands by category
  - `GET /api/logs` - Moderation log history
  - `GET /api/analytics` - Bot usage statistics
  - `GET /api/premium/:userId` - Check premium status
  - `GET /api/stats` - Server statistics
  - `POST /api/toggle/:command` - Toggle command (placeholder)
- **Purpose:** External dashboard integration, analytics, real-time monitoring

### Data Storage
- **profiles.json** - User introduction profiles
- **projectData.json** - Team project applications and workspaces
- **botConfig.json** - Server-specific bot configuration
- **data/logs.json** - Moderation actions, command execution analytics
- **config/premium.json** - Premium users and role configuration

### Technical Implementation
- **Modular Architecture:** Separated commands, handlers, and utilities for maintainability
- **AI Integration:** Google Gemini for natural language understanding, summarization, and generation
- **Error Handling:** Comprehensive try-catch with user-friendly error messages
- **Logging System:** All moderation actions logged with timestamps, moderator, and reason
- **Automated Cleanup:** Scheduled project cleanup for inactive team workspaces

## External Dependencies

### npm Packages
- `discord.js` v14+ - Discord API interaction and slash commands
- `@google/genai` - Google Gemini AI SDK for text analysis and generation
- `dotenv` - Environment variable management
- `express` - Dashboard API server
- `cors` - Cross-origin resource sharing for dashboard
- `node-cron` - Scheduled tasks and cleanup

### APIs
- **Discord API** - Core platform for bot interactions
- **Google Gemini AI** - Text analysis, summarization, contextual chat, quote generation

## Replit Configuration

### Workflow
- **Name:** discord-bot
- **Command:** `npm start`
- **Output Type:** Console
- **Ports:** Bot on Discord WebSocket, Dashboard API on 3000

### Required Environment Variables
Configure via Replit Secrets:
- `DISCORD_TOKEN` - Discord bot authentication token
- `GEMINI_API_KEY` - Google Gemini API key for AI features
- `INTRO_CHANNEL_ID` - Channel ID for user introductions
- `PROFILE_CHANNEL_ID` - Channel ID for formatted profiles
- `DASHBOARD_URL` (optional) - Dashboard base URL for link generation

### Bot Status
✅ **35 commands loaded and registered:**
- 7 Utility Commands
- 3 Moderation Commands
- 7 AI & Smart Commands
- 11 Premium Commands
- 4 Fun & Social Commands
- 3 Community Features
- 4 Team Launch Commands

## Security Notes
- All credentials use environment variables (no hardcoded secrets)
- Premium users validated via Discord roles or secure JSON config
- Moderation actions logged with full audit trail
- Data files protected via .gitignore
- Dashboard API uses CORS for controlled access

## Future Enhancements
- Dashboard UI frontend (currently REST API only)
- Advanced analytics and visualizations
- Custom command cooldowns
- XP system persistence
- Integration with external databases (PostgreSQL/MongoDB)
