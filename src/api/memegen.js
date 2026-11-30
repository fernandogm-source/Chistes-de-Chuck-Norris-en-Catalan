const TEMPLATES = [
  'drake',
  'doge',
  'buzz',
  'blb',
  'fine',
  'grumpycat',
  'ackbar',
  'disastergirl',
  'harold',
  'interesting',
  'fry',
  'cheems',
  'ggg',
  'captain',
  'dwight',
  'fwp',
];

function pickTemplate() {
  return TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
}

function escapeText(text) {
  return text
    .replace(/_/g, '__')
    .replace(/-/g, '--')
    .replace(/\s+/g, '_')
    .replace(/\?/g, '~q')
    .replace(/%/g, '~p')
    .replace(/#/g, '~h')
    .replace(/\//g, '~s')
    .replace(/"/g, "''");
}

function splitLines(text) {
  const sentences = text.match(/[^.!?]+[.!?]*\s*/g) || [text];
  if (sentences.length < 2) return ['', text.trim()];

  const half = Math.ceil(sentences.length / 2);
  return [
    sentences.slice(0, half).join('').trim(),
    sentences.slice(half).join('').trim(),
  ];
}

export function buildMemeUrl(text) {
  const [top, bottom] = splitLines(text).map(escapeText);
  return `https://api.memegen.link/images/${pickTemplate()}/${encodeURIComponent(top || '_')}/${encodeURIComponent(bottom || '_')}.png`;
}
