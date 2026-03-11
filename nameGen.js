// ─── nameGen.js ───────────────────────────────────────────────────────────────
// Smart name generation from a given prefix

const COMMON_SUFFIXES = [
  '', 'x', 'xx', 'xxx', 'xD', 'XD',
  '_', '_1', '_2', '_3', '_x', '_xx',
  'yt', 'YT', 'Yt', 'hd', 'HD',
  'pvp', 'PVP', 'mc', 'MC', 'Mc',
  'pro', 'Pro', 'PRO', 'noob', 'god',
  'real', 'Real', 'the', 'The', 'Official',
  'gaming', 'Gaming', 'plays', 'Plays',
  'lol', 'lmao', 'ez', 'EZ',
  '2024', '2023', '2022', '2021', '2020',
  '123', '1234', '12345', '321',
  '007', '420', '69', '999', '777',
];

const COMMON_PREFIXES_ADD = [
  '', 'i', 'I', 'xX', 'Xx', 'XX',
  'its', 'Its', 'im', 'Im', 'iam', 'IAm',
  'real', 'Real', 'the', 'The',
  'mr', 'Mr', 'MR', 'dr', 'Dr',
  'not', 'Not',
];

/**
 * Generate a prioritized list of names for the given prefix/suggestion.
 * @param {string} input - A prefix like "Steve" or a starting letter like "S"
 * @param {number} max   - Max names to return
 * @returns {string[]}
 */
function generateNames(input, max = 300) {
  const set = new Set();
  const add = (name) => {
    name = name.trim();
    if (
      name.length >= 3 &&
      name.length <= 16 &&
      /^[a-zA-Z0-9_]+$/.test(name)
    ) {
      set.add(name);
    }
  };

  // 1. Exact input with all suffixes (highest priority)
  for (const suf of COMMON_SUFFIXES) {
    add(input + suf);
    add(input.toLowerCase() + suf);
    add(input.toUpperCase() + suf);
    add(capitalize(input) + suf);
  }

  // 2. Common prefixes prepended to the input
  for (const pre of COMMON_PREFIXES_ADD) {
    add(pre + input);
    add(pre + capitalize(input));
  }

  // 3. input + _ + numbers
  for (let i = 0; i <= 999 && set.size < max; i++) {
    add(input + '_' + i);
    add(input + i);
    add(capitalize(input) + i);
    add(input.toLowerCase() + i);
  }

  // 4. Variations with double letters if short prefix
  if (input.length <= 4) {
    for (let i = 0; i < input.length; i++) {
      const doubled = input.slice(0, i + 1) + input[i] + input.slice(i + 1);
      add(doubled);
      for (const suf of COMMON_SUFFIXES.slice(0, 10)) {
        add(doubled + suf);
      }
    }
  }

  const names = [...set];
  return names.slice(0, max);
}

function capitalize(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

module.exports = { generateNames };
