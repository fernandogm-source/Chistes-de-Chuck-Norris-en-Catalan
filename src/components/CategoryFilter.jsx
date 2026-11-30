const CATEGORY_NAMES = {
  animal: 'Animals',
  career: 'Carrera',
  celebrity: 'Celebritats',
  dev: 'Desenvolupament',
  explicit: 'Explícit',
  fashion: 'Moda',
  food: 'Menjar',
  history: 'Història',
  money: 'Diners',
  movie: 'Cinema',
  music: 'Música',
  political: 'Política',
  religion: 'Religió',
  science: 'Ciència',
  sport: 'Esport',
  travel: 'Viatges',
};

export default function CategoryFilter({ categories, value, onChange, disabled }) {
  return (
    <label className="flex items-center gap-3 text-slate-300">
      <span className="font-medium">Categoria:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 disabled:opacity-50"
      >
        <option value="">Totes</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {CATEGORY_NAMES[cat] ?? cat}
          </option>
        ))}
      </select>
    </label>
  );
}
