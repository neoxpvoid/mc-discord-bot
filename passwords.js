// ─── passwords.js ─────────────────────────────────────────────────────────────
// Ordered by real-world frequency on cracked MC auth servers

const PASSWORDS = [
  // Most common MC server passwords
  '123456', '1234567890', '12345678', '123456789',
  'password', 'password1', 'Password1',
  '1234', '12345', '123',
  'qwerty', 'qwerty123', 'abc123',
  'iloveyou', 'admin', 'letmein',
  'welcome', 'monkey', 'dragon',
  'master', 'sunshine', 'princess',
  '111111', '222222', '333333', '666666',
  '000000', '112233', '121212',
  'pass', 'pass123', '1q2w3e',
  'minecraft', 'Minecraft', 'minecraft123',
  'server', 'Server', 'server123',
  'play', 'play123', 'game', 'game123',
  'super', 'super123', 'root', 'root123',
  'test', 'test123', 'guest', 'guest123',
  'login', 'login123', 'demo', 'demo123',
  'changeme', 'secret', 'shadow',
  '987654321', '654321', '741852963',
  'passw0rd', 'p@ssword', 'p@ss123',
  // Name-based (will be filled in dynamically)
  '__NAME__', '__NAME__123', '__NAME__1234',
  '__NAME__1', '__NAME__12', '__NAME__321',
  '__NAME__!', '__NAME__@', '__NAME__#',
  '1__NAME__', '123__NAME__',
];

/**
 * Get password list, optionally personalized with the username.
 * @param {string} username
 * @returns {string[]}
 */
function getPasswords(username) {
  return PASSWORDS.map(p => p.replace(/__NAME__/g, username));
}

module.exports = { getPasswords };
