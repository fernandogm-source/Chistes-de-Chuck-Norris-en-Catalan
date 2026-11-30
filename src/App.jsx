import { useCallback, useEffect, useRef, useState } from 'react';
import JokeCarousel from './components/JokeCarousel.jsx';
import CategoryFilter from './components/CategoryFilter.jsx';
import { fetchCategories, fetchRandomJoke } from './api/chuckNorris.js';
import { QuotaError, translateToCatalan } from './api/translate.js';
import { buildMemeUrl } from './api/memegen.js';

const JOKES_PER_BATCH = 5;
const MAX_ATTEMPTS = 15;

async function collectJokes(category, count, existingIds) {
  const found = [];
  let attempts = 0;
  let quotaReached = false;

  while (found.length < count && attempts < MAX_ATTEMPTS && !quotaReached) {
    attempts++;
    try {
      const joke = await fetchRandomJoke(category);
      if (existingIds.has(joke.id) || found.some((j) => j.id === joke.id)) continue;

      const ca = await translateToCatalan(joke.value);
      found.push({
        id: joke.id,
        en: joke.value,
        ca,
        image: buildMemeUrl(ca),
        icon: joke.icon_url,
        url: joke.url,
      });
    } catch (err) {
      if (err instanceof QuotaError) quotaReached = true;
    }
  }

  return { jokes: found, quotaReached };
}

export default function App() {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const started = useRef(false);

  const loadJokes = useCallback(async (cat, replace, currentJokes) => {
    setLoading(true);
    setError('');

    const existingIds = new Set(replace ? [] : currentJokes.map((j) => j.id));
    const { jokes: found, quotaReached } = await collectJokes(
      cat,
      JOKES_PER_BATCH,
      existingIds,
    );

    setJokes((prev) => (replace ? found : [...prev, ...found]));
    if (quotaReached) {
      setError('S\'ha arribat al límit diari de traduccions. Torna-ho a provar més tard.');
    } else if (found.length === 0) {
      setError('No s\'han pogut carregar acudits. Torna-ho a provar.');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    fetchCategories()
      .then(setCategories)
      .catch(() => setError('No s\'han pogut carregar les categories.'));
    loadJokes('', true, []);
  }, [loadJokes]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    loadJokes(cat, true, []);
  };

  const handleMore = () => {
    loadJokes(category, false, jokes);
  };

  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-4 py-10">
      <header className="text-center">
        <h1 className="text-4xl font-extrabold text-yellow-400">
          Acudits de Chuck Norris
        </h1>
        <p className="mt-2 text-slate-400">Traduïts al català</p>
      </header>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={handleCategoryChange}
          disabled={loading}
        />
        <button
          onClick={handleMore}
          disabled={loading}
          className="rounded-lg bg-yellow-400 px-5 py-2 font-semibold text-slate-900 hover:bg-yellow-300 transition disabled:opacity-50"
        >
          {loading ? 'Carregant...' : 'Més acudits'}
        </button>
      </div>

      {error && <p className="text-red-400">{error}</p>}

      {jokes.length > 0 && <JokeCarousel jokes={jokes} />}

      {loading && jokes.length === 0 && (
        <p className="text-slate-400">Carregant acudits...</p>
      )}
    </main>
  );
}
