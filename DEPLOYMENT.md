# Discord Bot Deployment Guide for pella.app

## 🎯 Overview

This document provides a comprehensive deployment checklist and instructions for deploying the Discord Intro Manager Bot to pella.app.

---

## 📋 Pre-Deployment Checklist

### Discord Setup
- [ ] Discord bot created in [Discord Developer Portal](https://discord.com/developers/applications)
- [ ] Bot token generated and saved securely
- [ ] Bot invited to Discord server with correct permissions:
  - [ ] Read Messages/View Channels
  - [ ] Send Messages
  - [ ] Embed Links
  - [ ] Read Message History
  - [ ] Manage Channels
  - [ ] Manage Permissions
  - [ ] Add Reactions
  - [ ] Manage Messages
  - [ ] Connect (for voice features)
  - [ ] Speak (for voice features)

### Channel and Role Setup
- [ ] Intro channel created (e.g., #introductions)
- [ ] Profile channel created (e.g., #profiles)
- [ ] Channel IDs copied (Enable Developer Mode → Right-click channel → Copy ID)
- [ ] Moderator role created and ID copied (optional)
- [ ] Guild/Server ID copied (optional)

### API Keys
- [ ] Google Gemini API key obtained from [Google AI Studio](https://aistudio.google.com/app/apikey) (optional but recommended)

---

## 🚀 Deployment Steps

### Step 1: Prepare Project Files

Files to upload to pella.app:
- [x] All `.js` files (index.js, commands/, handlers/, utils/)
- [x] `package.json`
- [x] `README.md`, `SETUP_GUIDE.md`, `DEPLOYMENT.md`
- [x] `VOICE_CONNECTION_FIX.md` (optional documentation)

Files to **NOT** upload:
- [ ] ❌ `node_modules/` (installed automatically)
- [ ] ❌ `profiles.json` (created automatically by bot)
- [ ] ❌ `projectData.json` (created automatically by bot)
- [ ] ❌ `botConfig.json` (created automatically by bot)
- [ ] ❌ `.env` file (use environment variables instead)
- [ ] ❌ `recordings/` directory (created automatically)
- [ ] ❌ `meeting-minutes/` directory (created automatically)

### Step 2: Create Project on pella.app

- [ ] Sign up/login to pella.app
- [ ] Create new Node.js project
- [ ] Upload project files
- [ ] Verify all files uploaded successfully

### Step 3: Configure Environment Variables

In pella.app project settings, add these environment variables:

#### Required Variables
| Variable Name | Value | Where to Get It |
|---------------|-------|-----------------|
| `DISCORD_TOKEN` | Your bot token | Discord Developer Portal → Your App → Bot tab → Token |
| `INTRO_CHANNEL_ID` | Channel ID | Discord → Right-click intro channel → Copy ID |
| `PROFILE_CHANNEL_ID` | Channel ID | Discord → Right-click profile channel → Copy ID |

#### Optional Variables
| Variable Name | Value | Where to Get It |
|---------------|-------|-----------------|
| `GEMINI_API_KEY` | API key | [Google AI Studio](https://aistudio.google.com/app/apikey) |
| `MOD_ROLE_ID` | Role ID | Discord → Server Settings → Roles → Right-click role → Copy ID |
| `GUILD_ID` | Server ID | Discord → Right-click server icon → Copy ID |

Checklist:
- [ ] DISCORD_TOKEN configured
- [ ] INTRO_CHANNEL_ID configured
- [ ] PROFILE_CHANNEL_ID configured
- [ ] GEMINI_API_KEY configured (optional)
- [ ] MOD_ROLE_ID configured (optional)
- [ ] Environment variables saved

### Step 4: Install Dependencies

- [ ] pella.app auto-detected `package.json`
- [ ] Run `npm install` (if not automatic)
- [ ] Verify no installation errors
- [ ] All 8 packages installed successfully:
  - [ ] discord.js
  - [ ] @google/genai
  - [ ] @discordjs/voice
  - [ ] dotenv
  - [ ] ffmpeg-static
  - [ ] libsodium-wrappers
  - [ ] opusscript
  - [ ] pdfkit
  - [ ] prism-media

### Step 5: Configure Start Command

- [ ] Set start command to: `node index.js` or `npm start`
- [ ] Verify command is saved

### Step 6: Start the Bot

- [ ] Start the pella.app project
- [ ] Check console logs for successful startup

Expected console output:
```
📌 Loaded command: add-teammate
📌 Loaded command: deleteintro
📌 Loaded command: edit-profile
📌 Loaded command: find_teammate
📌 Loaded command: join-vc-summary
📌 Loaded command: minutes
📌 Loaded command: project-showcase
📌 Loaded command: project-status
📌 Loaded command: setup-apply-button
📌 Loaded command: setup-bot
📌 Loaded command: setup-intro-button
📌 Loaded command: setup-reset
📌 Loaded command: stop-summary
📌 Loaded command: summarize-vc
📌 Loaded command: summary-mode
📌 Loaded command: update_intro
✅ Bot is online!
📝 Logged in as YourBotName#1234
🛠️ Bot Configuration: Complete ✅
🤖 Gemini AI: Enabled ✅
🎙️ Voice Summarizer: Enabled ✅
🪪 Modern Intro System: Enabled ✅
🔄 Registering slash commands...
✅ Slash commands registered successfully!
```

Verification checklist:
- [ ] All 16 commands loaded
- [ ] Bot is online message displayed
- [ ] Gemini AI enabled (if API key configured)
- [ ] Voice Summarizer enabled
- [ ] Slash commands registered successfully
- [ ] No error messages in console

### Step 7: Configure Bot in Discord

- [ ] Bot appears online in Discord server
- [ ] Run `/setup-bot` command as server administrator
- [ ] Select intro channel from dropdown
- [ ] Select profile channel from dropdown
- [ ] Select moderator role from dropdown (optional)
- [ ] Configuration saved successfully
- [ ] Run `/setup-intro-button` in desired channel
- [ ] Introduction button appears in channel

### Step 8: Test Bot Functionality

#### Test Introduction System
- [ ] Click "Introduce Yourself 🪪" button
- [ ] Fill out the modal form with test data
- [ ] Submit the form
- [ ] Profile posted in profiles channel
- [ ] Profile formatted correctly
- [ ] Update and Delete buttons appear (ephemeral message)

#### Test AI Features (if Gemini enabled)
- [ ] Profile includes AI-generated summary
- [ ] Experience level assigned correctly
- [ ] Role color matches experience level

#### Test Voice Features
- [ ] Join a voice channel
- [ ] Run `/join-vc-summary`
- [ ] Bot joins voice channel successfully
- [ ] Recording starts
- [ ] Run `/summarize-vc` after some conversation
- [ ] Summary generated successfully

#### Test Team Launch System
- [ ] Run `/setup-apply-button` in project channel
- [ ] Click "Apply 🚀" button
- [ ] Fill out project application
- [ ] Verification channel created
- [ ] Moderator can approve/reject
- [ ] Project workspace created on approval

---

## 🔍 Post-Deployment Verification

### Bot Health Check
- [ ] Bot status shows "Online" in Discord
- [ ] Bot responds to slash commands
- [ ] Console logs show no errors
- [ ] All features working as expected

### Performance Monitoring
- [ ] Check CPU usage on pella.app dashboard
- [ ] Check memory usage
- [ ] Verify disk space available
- [ ] Monitor API quota (Gemini)

### Data Files Created
- [ ] `botConfig.json` created with correct channel IDs
- [ ] `profiles.json` created (empty {} initially)
- [ ] `projectData.json` created (empty initially)
- [ ] `recordings/` directory created (for voice features)
- [ ] `meeting-minutes/` directory created (for PDF generation)

---

## ⚠️ Common Issues and Solutions

### Issue: Bot doesn't start

**Error:** `❌ ERROR: No Discord token found!`
- **Solution:** Add `DISCORD_TOKEN` to environment variables in pella.app

**Error:** `❌ ERROR: Channel IDs not configured!`
- **Solution:** Add `INTRO_CHANNEL_ID` and `PROFILE_CHANNEL_ID` to environment variables

**Error:** `Cannot find module 'discord.js'`
- **Solution:** Run `npm install` in pella.app terminal

### Issue: Bot starts but doesn't respond

**Possible causes:**
- Channel IDs are incorrect → Verify IDs match actual Discord channels
- Bot lacks permissions → Check bot role has all required permissions
- Commands not registered → Wait 1-2 minutes, then run `/setup-bot`
- Bot configuration incomplete → Run `/setup-bot` in Discord

### Issue: AI features not working

**Possible causes:**
- Gemini API key not set → Add `GEMINI_API_KEY` to environment variables
- API key invalid → Generate new key from Google AI Studio
- API quota exceeded → Check quota in Google AI Studio
- **Note:** Bot works without Gemini but with limited features

### Issue: Voice features not working

**Possible causes:**
- Bot lacks Connect permission → Add Connect permission to bot role
- Bot lacks Speak permission → Add Speak permission to bot role
- ffmpeg not available → Contact pella.app support (usually pre-installed)
- Network timeout → Check pella.app status and network connectivity

### Issue: Data not persisting

**Possible causes:**
- Filesystem cleared on restart → This is normal for some platforms
- **Solution:** For production, consider migrating to PostgreSQL/MongoDB database
- **Current limitation:** File-based storage is suitable for < 1000 members

---

## 📊 Monitoring and Maintenance

### Daily Checks
- [ ] Bot online status
- [ ] Console logs for errors
- [ ] Response to commands

### Weekly Checks
- [ ] Disk space usage (voice recordings)
- [ ] Gemini API quota remaining
- [ ] User activity and engagement

### Monthly Checks
- [ ] Review and archive old projects (auto-cleanup after 15 days)
- [ ] Clean old recordings (auto-cleanup after 7 days)
- [ ] Clean old PDF minutes (auto-cleanup after 30 days)
- [ ] Update dependencies if needed

### Auto-Cleanup Features
The bot automatically maintains itself:
- 🧹 Voice recordings older than 7 days are deleted
- 🧹 PDF meeting minutes older than 30 days are deleted
- 🧹 Inactive projects (15+ days) receive warnings
- 🧹 Projects inactive for 18+ days are archived

---

## 🔄 Updating the Bot

To deploy updates:
1. Upload updated files to pella.app
2. Restart the pella.app project
3. Verify bot restarts successfully
4. Check console logs for any new errors
5. Test affected features

---

## 📞 Support Resources

### Documentation
- `README.md` - Complete feature documentation
- `SETUP_GUIDE.md` - Discord setup and configuration
- `VOICE_CONNECTION_FIX.md` - Voice feature troubleshooting
- `DEPLOYMENT.md` - This file

### External Resources
- [Discord Developer Portal](https://discord.com/developers/applications)
- [Google AI Studio](https://aistudio.google.com/app/apikey)
- [Discord.js Documentation](https://discord.js.org/)
- [pella.app Documentation](https://pella.app/docs)

### Bot Capabilities
- 16 slash commands
- AI-powered member introductions
- Team project workspaces
- Voice channel recording and summarization
- PDF meeting minutes generation
- AI teammate matching

---

## ✅ Deployment Complete

Once all checklist items are complete, your bot is successfully deployed to pella.app!

**Final verification:**
- [ ] Bot online 24/7
- [ ] All commands working
- [ ] Users can introduce themselves
- [ ] Profiles are posted correctly
- [ ] All features tested and working
- [ ] Monitoring setup complete

**Deployment Date:** _________________

**Deployed By:** _________________

**Bot Version:** 1.0.0

**Status:** ✅ Production Ready

---

**Last Updated:** November 10, 2025
