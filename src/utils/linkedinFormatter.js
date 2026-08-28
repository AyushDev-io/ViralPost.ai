/**
 * LinkedIn Unicode text formatting utility.
 * Converts standard ASCII text into Unicode Bold, Italic, Monospace, and bullet styles
 * that render natively on LinkedIn without needing markdown support.
 */

// Mapping offsets for mathematical alphanumeric symbols
const boldMap = {
  a: '𝗮', b: '𝗯', c: '𝗰', d: '𝗱', e: '𝗲', f: '𝗳', g: '𝗴', h: '𝗵', i: '𝗶', j: '𝗷',
  k: '𝗸', l: '𝗹', m: '𝗺', n: '𝗻', o: '𝗼', p: '𝗽', q: '𝗾', r: '𝗿', s: '𝘀', t: '𝘁',
  u: '𝘂', v: '𝘃', w: '𝘄', x: '𝘅', y: '𝘆', z: '𝘇',
  A: '𝗔', B: '𝗕', C: '𝗖', D: '𝗗', E: '𝗘', F: '𝗙', G: '𝗚', H: '𝗛', I: '𝗜', J: '𝗝',
  K: '𝗞', L: '𝗟', M: '𝗠', N: '𝗡', O: '𝗢', P: '𝗣', Q: '𝗤', R: '𝗥', S: '𝗦', T: '𝗧',
  U: '𝗨', V: '𝗩', W: '𝗪', X: '𝗫', Y: '𝗬', Z: '𝗭',
  '0': '𝟬', '1': '𝟭', '2': '𝟮', '3': '𝟯', '4': '𝟰', '5': '𝟱', '6': '𝟲', '7': '𝟳', '8': '𝟴', '9': '𝟵'
};

const italicMap = {
  a: '𝘢', b: '𝘣', c: '𝘤', d: '𝘥', e: '𝘦', f: '𝘧', g: '𝘨', h: '𝘩', i: '𝘪', j: '𝘫',
  k: '𝘬', l: '𝘭', m: '𝘮', n: '𝘯', o: '𝘰', p: '𝘱', q: '𝘲', r: '𝘳', s: '𝘴', t: '𝘵',
  u: '𝘶', v: '𝘷', w: '𝘸', x: '𝘹', y: '𝘺', z: '𝘻',
  A: '𝘈', B: '𝘉', C: '𝘊', D: '𝘋', E: '𝘌', F: '𝘍', G: '𝘎', H: '𝘏', I: '𝘐', J: '𝘑',
  K: '𝘒', L: '𝘓', M: '𝘔', N: '𝘕', O: '𝘖', P: '𝘗', Q: '𝘘', R: '𝘙', S: '𝘚', T: '𝘛',
  U: '𝘜', V: '𝘝', W: '𝘞', X: '𝘟', Y: '𝘠', Z: '𝘡'
};

const monospaceMap = {
  a: '𝚊', b: '𝚋', c: '𝚌', d: '𝚍', e: '𝚎', f: '𝚏', g: '𝚐', h: '𝚑', i: '𝚒', j: '𝚓',
  k: '𝚔', l: '𝚕', m: '𝚖', n: '𝚗', o: '𝚘', p: '𝚙', q: '𝚚', r: '𝚛', s: '𝚜', t: '𝚝',
  u: '𝚞', v: '𝚟', w: '𝚠', x: '𝚡', y: '𝚢', z: '𝚣',
  A: '𝙰', B: '𝙱', C: '𝙲', D: '𝙳', E: '𝙴', F: '𝙵', G: '𝙶', H: '𝙷', I: '𝙸', J: '𝙹',
  K: '𝙺', L: '𝙻', M: '𝙼', N: '𝙽', O: '𝙾', P: '𝙿', Q: '𝚀', R: '𝚁', S: '𝚂', T: '𝚃',
  U: '𝚄', V: '𝚅', W: '𝚆', X: '𝚇', Y: '𝚈', Z: '𝚉',
  '0': '𝟶', '1': '𝟷', '2': '𝟸', '3': '𝟹', '4': '𝟺', '5': '𝟻', '6': '𝟼', '7': '𝟽', '8': '𝟾', '9': '𝟿'
};

// Reverse map to restore standard characters
const reverseMap = {};
[boldMap, italicMap, monospaceMap].forEach(map => {
  Object.entries(map).forEach(([key, val]) => {
    reverseMap[val] = key;
  });
});

/**
 * Apply bold formatting to string
 */
export function toUnicodeBold(text) {
  if (!text) return '';
  return text.split('').map(char => boldMap[char] || char).join('');
}

/**
 * Apply italic formatting to string
 */
export function toUnicodeItalic(text) {
  if (!text) return '';
  return text.split('').map(char => italicMap[char] || char).join('');
}

/**
 * Apply monospace formatting to string
 */
export function toUnicodeMonospace(text) {
  if (!text) return '';
  return text.split('').map(char => monospaceMap[char] || char).join('');
}

/**
 * Remove unicode formatting and return plain text
 */
export function removeUnicodeFormatting(text) {
  if (!text) return '';
  return text.split('').map(char => reverseMap[char] || char).join('');
}

/**
 * Clean up markdown markers (**bold**, *italic*, # headings) into native LinkedIn format
 */
export function convertMarkdownToLinkedIn(text) {
  if (!text) return '';
  let result = text;
  
  // Replace bold **text** or __text__ with Unicode bold
  result = result.replace(/\*\*(.*?)\*\*/g, (_, p1) => toUnicodeBold(p1));
  result = result.replace(/__(.*?)__/g, (_, p1) => toUnicodeBold(p1));
  
  // Replace italic *text* with Unicode italic
  result = result.replace(/(?:^|\s)\*([^\*]+)\*(?:\s|$)/g, (match, p1) => match.replace(`*${p1}*`, toUnicodeItalic(p1)));
  
  // Replace headings (# Heading) with Bold
  result = result.replace(/^#{1,6}\s+(.+)$/gm, (_, p1) => toUnicodeBold(p1));

  // Replace backtick code `code` with monospace
  result = result.replace(/`([^`]+)`/g, (_, p1) => toUnicodeMonospace(p1));

  return result;
}

/**
 * Virality and Engagement Scoring Engine
 * Analyzes hook strength, whitespace density, readability, and LinkedIn algorithm signals
 */
export function analyzePostVirality(text) {
  if (!text || text.trim().length === 0) {
    return {
      score: 0,
      grade: 'N/A',
      wordCount: 0,
      charCount: 0,
      readingTimeSeconds: 0,
      hookScore: 0,
      whitespaceScore: 0,
      ctaScore: 0,
      readabilityScore: 0,
      seeMoreCutoffIndex: 0,
      firstLines: '',
      tips: ['Start typing or generate a post to see your virality breakdown.']
    };
  }

  const cleanText = removeUnicodeFormatting(text);
  const charCount = cleanText.length;
  const words = cleanText.trim().split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;
  const lines = text.split('\n');
  const nonBlankLines = lines.filter(l => l.trim().length > 0);
  const readingTimeSeconds = Math.max(5, Math.round((wordCount / 200) * 60));

  // 1. Hook Analysis (First 2-3 lines or first 210 characters before LinkedIn "see more" cutoff)
  const first3Lines = lines.slice(0, 3).join('\n');
  const hookText = (first3Lines.length > 210 ? first3Lines.slice(0, 210) : first3Lines).toLowerCase();
  
  let hookScore = 50; // baseline
  const hookTriggers = [
    /\d+/, // Numbers (e.g. 5, $100k, 3 years)
    /\b(how|why|i spent|stop|never|secret|mistake|lesson|framework|truth|rule|guide|built|learned)\b/i,
    /\?/, // Question
    /[:—–-]$/, // Intrigue cliffhanger ending
    /\b(here's|here is|steal this|breakdown)\b/i
  ];
  
  hookTriggers.forEach(pattern => {
    if (pattern.test(hookText)) hookScore += 10;
  });
  if (lines[0] && lines[0].length > 10 && lines[0].length < 90) hookScore += 10; // Punchy short first line
  hookScore = Math.min(100, Math.max(20, hookScore));

  // 2. Whitespace & Dwell-Time Spacing Analysis
  let whitespaceScore = 50;
  const blankLines = lines.length - nonBlankLines.length;
  const avgWordsPerLine = wordCount / Math.max(1, nonBlankLines.length);

  if (avgWordsPerLine <= 14 && avgWordsPerLine >= 4) whitespaceScore += 25; // Good short punchy paragraphs
  else if (avgWordsPerLine > 25) whitespaceScore -= 20; // Wall of text penalty

  if (blankLines >= 2) whitespaceScore += 25; // Good separation
  whitespaceScore = Math.min(100, Math.max(20, whitespaceScore));

  // 3. CTA & Interaction Driver Analysis
  let ctaScore = 40;
  const lastPart = lines.slice(-4).join(' ').toLowerCase();
  if (/\?/.test(lastPart)) ctaScore += 25; // Asking a question
  if (/\b(thoughts|agree|drop a comment|comment below|share|repost|what do you think|save this)\b/i.test(lastPart)) ctaScore += 25;
  if (/#\w+/.test(text)) ctaScore += 10; // Contains hashtags
  ctaScore = Math.min(100, Math.max(20, ctaScore));

  // 4. Readability & Length Optimization
  let readabilityScore = 70;
  if (wordCount >= 100 && wordCount <= 350) readabilityScore += 20; // Sweet spot for LinkedIn
  else if (wordCount < 50) readabilityScore -= 20;
  else if (wordCount > 600) readabilityScore -= 15;
  readabilityScore = Math.min(100, Math.max(30, readabilityScore));

  // Overall Weighted Score
  const totalScore = Math.round(
    (hookScore * 0.35) + 
    (whitespaceScore * 0.25) + 
    (ctaScore * 0.20) + 
    (readabilityScore * 0.20)
  );

  // Grade & Practical Tips
  let grade = 'B';
  if (totalScore >= 90) grade = 'A+ (Viral Ready 🔥)';
  else if (totalScore >= 80) grade = 'A (High Engagement ✨)';
  else if (totalScore >= 70) grade = 'B (Solid Post 👍)';
  else if (totalScore >= 60) grade = 'C (Needs Polish ✍️)';
  else grade = 'D (Optimize Spacing & Hook ⚠️)';

  const tips = [];
  if (hookScore < 70) {
    tips.push('Make the first line punchier: use a number, contrarian statement, or cliffhanger.');
  }
  if (whitespaceScore < 70) {
    tips.push('Break long paragraphs into 1-2 sentence lines with blank lines for better mobile dwell time.');
  }
  if (ctaScore < 70) {
    tips.push('Add an engaging closing question or discussion trigger in the last 2 lines.');
  }
  if (charCount > 2800) {
    tips.push(`Approaching LinkedIn's 3,000 character limit (${charCount}/3000). Consider trimming.`);
  }
  if (!/#\w+/.test(text)) {
    tips.push('Add 3-5 relevant hashtags at the bottom to expand feed discovery.');
  }
  if (tips.length === 0) {
    tips.push('Excellent layout! Strong hook, great mobile whitespace, and high engagement potential.');
  }

  // Calculate cut-off preview position (typical LinkedIn desktop fold happens around 210 chars or line 3)
  let seeMoreCutoffIndex = 210;
  let charSum = 0;
  for (let i = 0; i < Math.min(3, lines.length); i++) {
    charSum += lines[i].length + 1;
  }
  seeMoreCutoffIndex = Math.min(charSum, 210);

  return {
    score: totalScore,
    grade,
    wordCount,
    charCount,
    readingTimeSeconds,
    hookScore,
    whitespaceScore,
    ctaScore,
    readabilityScore,
    seeMoreCutoffIndex,
    firstLines: text.slice(0, seeMoreCutoffIndex),
    tips
  };
}
