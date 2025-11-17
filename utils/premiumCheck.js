const fs = require('fs');
const path = require('path');

const PREMIUM_FILE = path.join(__dirname, '..', 'config', 'premium.json');

function loadPremiumConfig() {
  try {
    if (!fs.existsSync(PREMIUM_FILE)) {
      const defaultConfig = { users: [], roles: ["Premium", "Architect", "VIP"] };
      fs.writeFileSync(PREMIUM_FILE, JSON.stringify(defaultConfig, null, 2));
      return defaultConfig;
    }
    const data = fs.readFileSync(PREMIUM_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading premium config:', error);
    return { users: [], roles: [] };
  }
}

function isPremiumUser(userId, member) {
  const premium = loadPremiumConfig();
  
  if (premium.users.includes(userId)) {
    return true;
  }
  
  if (member && member.roles && member.roles.cache) {
    return member.roles.cache.some(role => premium.roles.includes(role.name));
  }
  
  return false;
}

function addPremiumUser(userId) {
  const premium = loadPremiumConfig();
  if (!premium.users.includes(userId)) {
    premium.users.push(userId);
    fs.writeFileSync(PREMIUM_FILE, JSON.stringify(premium, null, 2));
    return true;
  }
  return false;
}

function removePremiumUser(userId) {
  const premium = loadPremiumConfig();
  const index = premium.users.indexOf(userId);
  if (index > -1) {
    premium.users.splice(index, 1);
    fs.writeFileSync(PREMIUM_FILE, JSON.stringify(premium, null, 2));
    return true;
  }
  return false;
}

module.exports = {
  isPremiumUser,
  addPremiumUser,
  removePremiumUser,
  loadPremiumConfig
};
