// Generate unique ID
const generateId = (prefix = '') => {
  return prefix + Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
};

module.exports = { generateId };
