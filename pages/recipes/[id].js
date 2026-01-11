import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { recipes } from "../../data/recipes";
import { loadState, saveState } from "../../lib/storage";

function round1(x) { return Math.round(x * 10) / 10; }
function fmtJPY(n) {
  try {
    return new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY", maximumFractionDigits: 0 }).format(n);
  } catch {
    return "¥" + Math.round(n).toString();
  }
}

export default function RecipePage() {
  const router = useRouter();
  const { id } = router.query;

  const recipe = useMemo(() => recipes.find(r => r.id === id), [id]);
  const storageKey = useMemo(() => (id ? `yakinikuOro:recipe:${id}` : null), [id]);

  const presets = useMemo(() => ([
    { label: "3.6L", liters: 3.6 },
    { label: "5L", liters: 5 },
    { label: "10L", liters: 10 },
    { label: "20L", liters: 20 }
  ]), []);

  const defaultForecast = useMemo(() => ({
    targetLiters: recipe?.baseYieldLiters ?? 3.6,
    bottleSizeMl: 250,
    pricePerBottle: 1200
  }), [recipe]);

  const [ingredients, setIngredients] = useState([]);
  const [forecast, setForecast] = useState({ targetLiters: 3.6, bottleSizeMl: 250, pricePerBottle: 1200 });

  // load persisted state
  useEffect(() => {
    if (!recipe || !storageKey) return;

    const saved = loadState(storageKey, null);
    setIngredients(saved?.ingredients ? saved.ingredients : recipe.ingredients);

    const savedForecast = loadState(storageKey + ":forecast", null);
    setForecast(savedForecast ? { ...defaultForecast, ...savedForecast } : defaultForecast);
  }, [recipe, storageKey, defaultForecast]);

  // persist state
  useEffect(() => {
    if (!storageKey) return;
    if (ingredients.length) saveState(storageKey, { ingredients });
  }, [ingredients, storageKey]);

  useEffect(() => {
    if (!storageKey) return;
    saveState(storageKey + ":forecast", forecast);
  }, [forecast, storageKey]);

  const scale = useMemo(() => {
    if (!recipe) return 1;
    const base = recipe.baseYieldLiters || 3.6;
    const t = Number(forecast.targetLiters) || base;
    return t / base;
  }, [forecast.targetLiters, recipe]);

  const totalMl = useMemo(() => {
    const t = Number(forecast.targetLiters) || 0;
    return Math.max(0, Math.round(t * 1000));
  }, [forecast.targetLiters]);

  const bottleCount = useMemo(() => {
    const size = Number(forecast.bottleSizeMl) || 250;
    if (size <= 0) return 0;
    return Math.floor(totalMl / size);
  }, [totalMl, forecast.bottleSizeMl]);

  const revenue = useMemo(() => {
    const p = Number(forecast.pricePerBottle) || 0;
    return bottleCount * p;
  }, [bottleCount, forecast.pricePerBottle]);

  function updateIngredient(ingId, patch) {
    setIngredients(prev => prev.map(it => it.id === ingId ? { ...it, ...patch } : it));
  }

  function setPreset(liters) {
    setForecast(f => ({ ...f, targetLiters: liters }));
  }

  function resetAll() {
    if (!recipe) return;
    setIngredients(recipe.ingredients);
    setForecast(defaultForecast);
  }

  if (!id) {
    return (
      <main className="page">
        <div className="container">
          <div className="card">
            <h1 className="h2">Loading…</h1>
            <p className="muted">Go back to recipes if this does not load.</p>
            <Link className="btn" href="/recipes">Back</Link>
          </div>
        </div>
      </main>
    );
  }

  if (!recipe) {
    return (
      <main className="page">
        <div className="container">
          <div className="card">
            <h1 className="h2">Recipe not found</h1>
            <p className="muted">No recipe matches the provided ID. Please select a valid recipe.</p>
            <Link className="btn" href="/recipes">Back to Recipes</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container">
        <div className="toprow">
          <div>
            <div className="badge"><span className="dot" /><span>YAKINIKU ORO · Production Sheet</span></div>
            <h1 className="h1">{recipe.name}</h1>
            <p className="muted">{recipe.subtitle}</p>
          </div>
          <div className="actions">
            <Link className="btn ghost" href="/recipes">Recipes</Link>
            <button className="btn ghost danger" type="button" onClick={resetAll}>Reset</button>
          </div>
        </div>

        <section className="card">
          <div className="sectionHead">
            <h2 className="h2">Batch size, bottle output & revenue</h2>
            <div className="kicker">Preset + Custom</div>
          </div>

          <div className="controls">
            <div className="control">
              <div className="label">Base yield</div>
              <div className="value">{recipe.baseYieldLiters} L</div>
              <div className="muted mini">Reference recipe volume</div>
            </div>

            <div className="control">
              <div className="label">Select preset</div>
              <div className="presetRow">
                {presets.map(p => (
                  <button
                    key={p.label}
                    className={Number(forecast.targetLiters) === p.liters ? "pillBtn active" : "pillBtn"}
                    type="button"
                    onClick={() => setPreset(p.liters)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="muted mini">Presets: 3.6L / 5L / 10L / 20L</div>
            </div>

            <div className="control">
              <div className="label">Custom batch size (L)</div>
              <input
                className="input"
                type="number"
                min="0.1"
                step="0.1"
                value={forecast.targetLiters}
                onChange={(e) => setForecast(f => ({ ...f, targetLiters: e.target.value }))}
              />
              <input
                className="range"
                type="range"
                min="0.5"
                max="50"
                step="0.1"
                value={forecast.targetLiters}
                onChange={(e) => setForecast(f => ({ ...f, targetLiters: e.target.value }))}
              />
            </div>

            <div className="control">
              <div className="label">Bottle size</div>
              <select
                className="select"
                value={forecast.bottleSizeMl}
                onChange={(e) => setForecast(f => ({ ...f, bottleSizeMl: Number(e.target.value) }))}
              >
                <option value={250}>250 ml</option>
                <option value={350}>350 ml</option>
              </select>
              <div className="muted mini">Total sauce: {totalMl.toLocaleString("ja-JP")} ml</div>
            </div>

            <div className="control">
              <div className="label">Price per bottle (JPY)</div>
              <input
                className="input"
                type="number"
                min="0"
                step="10"
                value={forecast.pricePerBottle}
                onChange={(e) => setForecast(f => ({ ...f, pricePerBottle: e.target.value }))}
              />
              <div className="muted mini">Revenue updates automatically</div>
            </div>

            <div className="control highlight">
              <div className="label">Results</div>
              <div className="valueBig">{bottleCount.toLocaleString("ja-JP")} bottles</div>
              <div className="muted">Revenue: <strong className="gold">{fmtJPY(revenue)}</strong></div>
              <div className="muted">Scale: {round1(scale)}×</div>
            </div>
          </div>

          <div className="note">
            <strong>Calculation:</strong> bottles = floor(total_ml ÷ bottle_size_ml). Consider headspace/waste separately.
          </div>
        </section>

        <section className="card">
          <div className="sectionHead">
            <h2 className="h2">Ingredients (editable)</h2>
            <div className="kicker">Scaled quantities update automatically</div>
          </div>

          <div className="tableWrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Ingredient</th>
                  <th>Base Qty</th>
                  <th>Unit</th>
                  <th>Scaled Qty</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {ingredients.map(it => {
                  const scaled = (Number(it.baseQty) || 0) * scale;
                  const display = it.unit === "g" ? Math.round(scaled) : round1(scaled);
                  return (
                    <tr key={it.id}>
                      <td>
                        <input className="input" value={it.name} onChange={(e) => updateIngredient(it.id, { name: e.target.value })} />
                      </td>
                      <td>
                        <input className="input" type="number" value={it.baseQty} onChange={(e) => updateIngredient(it.id, { baseQty: Number(e.target.value) })} />
                      </td>
                      <td>
                        <input className="input" value={it.unit} onChange={(e) => updateIngredient(it.id, { unit: e.target.value })} />
                      </td>
                      <td>
                        <div className="readonly">{display} <span className="muted">{it.unit}</span></div>
                      </td>
                      <td>
                        <input className="input" placeholder="Supplier / batch notes / QC…" value={it.notes || ""} onChange={(e) => updateIngredient(it.id, { notes: e.target.value })} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <div className="sectionHead">
            <h2 className="h2">Method</h2>
            <div className="kicker">Production-ready steps</div>
          </div>
          <ol className="steps">
            {recipe.method.map((s, idx) => (
              <li key={idx}><span className="stepNum">{idx + 1}</span><span>{s}</span></li>
            ))}
          </ol>
        </section>

        <footer className="footer">
          <div className="muted">Saved locally in your browser (localStorage). Ready for database integration later.</div>
        </footer>
      </div>
    </main>
  );
}
