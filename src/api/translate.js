const MAX_BYTES = 450;
const DELAY_MS = 1000;
const STORAGE_KEY = 'chuck-norris-translations';

const MYMEMORY_EMAIL = import.meta.env.VITE_MYMEMORY_EMAIL;

export class QuotaError extends Error {
  constructor() {
    super('Límit de traduccions assolit');
    this.name = 'QuotaError';
  }
}

const cache = new Map(
  Object.entries(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')),
);

let queue = Promise.resolve();

function enqueue(task) {
  const run = queue.then(async () => {
    const result = await task();
    await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

function splitText(text) {
  const sentences = text.match(/[^.!?]+[.!?]*\s*/g) || [text];
  const encoder = new TextEncoder();
  const chunks = [];
  let current = '';

  for (const sentence of sentences) {
    if (current && encoder.encode(current + sentence).length > MAX_BYTES) {
      chunks.push(current.trim());
      current = '';
    }
    current += sentence;
  }

  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

async function translateWithMyMemory(text) {
  const params = new URLSearchParams({ q: text, langpair: 'en|ca' });
  if (MYMEMORY_EMAIL) params.set('de', MYMEMORY_EMAIL);

  const res = await fetch(`https://api.mymemory.translated.net/get?${params}`);
  if (res.status === 429) throw new QuotaError();
  if (!res.ok) throw new Error('Error de MyMemory');

  const data = await res.json();
  if (data.quotaFinished || Number(data.responseStatus) === 429) throw new QuotaError();
  if (Number(data.responseStatus) !== 200) {
    throw new Error(data.responseDetails || 'Error de MyMemory');
  }
  return data.responseData.translatedText;
}

async function translateWithGoogle(text) {
  const params = new URLSearchParams({
    client: 'gtx',
    sl: 'en',
    tl: 'ca',
    dt: 't',
    q: text,
  });

  const res = await fetch(`https://translate.googleapis.com/translate_a/single?${params}`);
  if (res.status === 429) throw new QuotaError();
  if (!res.ok) throw new Error('Error de Google');

  const data = await res.json();
  return data[0].map((part) => part[0]).join('');
}

const PROVIDERS = [translateWithMyMemory, translateWithGoogle];

async function translateChunk(text) {
  let quotaHit = false;

  for (const provider of PROVIDERS) {
    try {
      return await enqueue(() => provider(text));
    } catch (err) {
      if (err instanceof QuotaError) quotaHit = true;
    }
  }

  throw quotaHit ? new QuotaError() : new Error('Cap proveïdor ha pogut traduir el text');
}

export async function translateToCatalan(text) {
  if (cache.has(text)) return cache.get(text);

  const parts = [];
  for (const chunk of splitText(text)) {
    parts.push(await translateChunk(chunk));
  }

  const result = parts.join(' ');
  cache.set(text, result);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(cache)));
  return result;
}
