
import Link from "next/link";
import { useState, useMemo } from "react";
import { recipes as initialRecipes } from "../../data/recipes";

function highlight(text, query) {
  if (!query) return text;
  // Split query into words, escape regex, join with | for multi-word highlight
  const words = query.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return text;
  const regex = new RegExp(`(${words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? <mark key={i} style={{ background: "#d2b46c33", color: "#d2b46c" }}>{part}</mark> : part
  );
}

export default function RecipesPage() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState(initialRecipes);
  const [adding, setAdding] = useState(false);
  const [newRecipe, setNewRecipe] = useState({
    name: "",
    subtitle: "",
    baseYieldLiters: "",
    ingredients: [{ id: Date.now(), name: "", baseQty: "", unit: "" }],
    method: [""],
    prepTime: "",
    servings: "",
    notes: ""
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return recipes;
    const words = q.split(/\s+/).filter(Boolean);
    return recipes.filter(r => {
      const hay = (r.name + ' ' + (r.subtitle || '')).toLowerCase();
      return words.every(word => hay.includes(word));
    });
  }, [search, recipes]);

  function handleAddIngredient() {
    setNewRecipe(r => ({
      ...r,
      ingredients: [...r.ingredients, { id: Date.now() + Math.random(), name: "", baseQty: "", unit: "" }]
    }));
  }

  function handleRemoveIngredient(idx) {
    setNewRecipe(r => ({
      ...r,
      ingredients: r.ingredients.filter((_, i) => i !== idx)
    }));
  }

  function handleIngredientChange(idx, field, value) {
    setNewRecipe(r => ({
      ...r,
      ingredients: r.ingredients.map((ing, i) => i === idx ? { ...ing, [field]: value } : ing)
    }));
  }

  function handleMethodChange(idx, value) {
    setNewRecipe(r => ({
      ...r,
      method: r.method.map((step, i) => i === idx ? value : step)
    }));
  }

  function handleAddStep() {
    setNewRecipe(r => ({ ...r, method: [...r.method, ""] }));
  }

  function handleRemoveStep(idx) {
    setNewRecipe(r => ({ ...r, method: r.method.filter((_, i) => i !== idx) }));
  }

  function handleSave() {
    const id = newRecipe.name.trim().toLowerCase().replace(/\s+/g, "-") + "-" + Date.now();
    setRecipes(rs => [
      { ...newRecipe, id, baseYieldLiters: Number(newRecipe.baseYieldLiters) || 0 },
      ...rs
    ]);
    setAdding(false);
    setNewRecipe({
      name: "",
      subtitle: "",
      baseYieldLiters: "",
      ingredients: [{ id: Date.now(), name: "", baseQty: "", unit: "" }],
      method: [""],
      prepTime: "",
      servings: "",
      notes: ""
    });
  }

  function handleCancel() {
    setAdding(false);
    setNewRecipe({
      name: "",
      subtitle: "",
      baseYieldLiters: "",
      ingredients: [{ id: Date.now(), name: "", baseQty: "", unit: "" }],
      method: [""],
      prepTime: "",
      servings: "",
      notes: ""
    });
  }

  // --- END OF LOGIC, BEGIN RENDER ---
  return (
    <main className="page" role="main">
      <div className="container">
        <nav className="toprow" aria-label="Main navigation">
          <div>
            <div className="badge" aria-hidden="true"><span className="dot" /><span>YAKINIKU ORO</span></div>
            <h1 className="h1">Recipes</h1>
            <p className="muted">Select a recipe to edit, scale, bottle, and forecast revenue.</p>
          </div>
          <Link className="btn ghost" href="/" aria-label="Go to home page">Home</Link>
        </nav>

        <div style={{ marginBottom: 24, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <input
            className="input"
            type="text"
            placeholder="Search recipes by name or subtitle..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ maxWidth: 400 }}
            autoFocus
            aria-label="Search recipes"
          />
          <button
            className="btn-elegant"
            onClick={() => setAdding(true)}
            disabled={adding}
            aria-label="Create new recipe"
          >
            + Create New Recipe
          </button>
        </div>

        {adding && (
          <div className="card" style={{ marginBottom: 24, maxWidth: 700, marginLeft: 'auto', marginRight: 'auto' }}>
            <h2 className="h2">New Sauce Recipe</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input
                className="input"
                placeholder="Recipe name*"
                value={newRecipe.name}
                onChange={e => setNewRecipe(r => ({ ...r, name: e.target.value }))}
                required
                style={{ fontWeight: 600, fontSize: 18 }}
                aria-label="Recipe name"
              />
              <input
                className="input"
                placeholder="Subtitle / Description"
                value={newRecipe.subtitle}
                onChange={e => setNewRecipe(r => ({ ...r, subtitle: e.target.value }))}
                aria-label="Subtitle"
              />
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <input
                  className="input"
                  placeholder="Base yield (L)"
                  type="number"
                  min="0"
                  value={newRecipe.baseYieldLiters}
                  onChange={e => setNewRecipe(r => ({ ...r, baseYieldLiters: e.target.value }))}
                  style={{ maxWidth: 160 }}
                  aria-label="Base yield in liters"
                />
                <input
                  className="input"
                  placeholder="Preparation time (e.g. 30 min)"
                  value={newRecipe.prepTime}
                  onChange={e => setNewRecipe(r => ({ ...r, prepTime: e.target.value }))}
                  style={{ maxWidth: 180 }}
                  aria-label="Preparation time"
                />
                <input
                  className="input"
                  placeholder="Servings"
                  type="number"
                  min="1"
                  value={newRecipe.servings}
                  onChange={e => setNewRecipe(r => ({ ...r, servings: e.target.value }))}
                  style={{ maxWidth: 120 }}
                  aria-label="Servings"
                />
              </div>
              <div>
                <div className="label" style={{ marginBottom: 4 }}>Ingredients</div>
                {newRecipe.ingredients.map((ing, idx) => (
                  <div key={ing.id} style={{ display: 'flex', gap: 8, marginBottom: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                    <input
                      className="input"
                      placeholder="Name"
                      value={ing.name}
                      onChange={e => handleIngredientChange(idx, 'name', e.target.value)}
                      style={{ minWidth: 120, flex: 2 }}
                      aria-label={`Ingredient name ${idx+1}`}
                    />
                    <input
                      className="input"
                      placeholder="Qty"
                      type="number"
                      min="0"
                      value={ing.baseQty}
                      onChange={e => handleIngredientChange(idx, 'baseQty', e.target.value)}
                      style={{ width: 80 }}
                      aria-label={`Ingredient quantity ${idx+1}`}
                    />
                    <input
                      className="input"
                      placeholder="Unit"
                      value={ing.unit}
                      onChange={e => handleIngredientChange(idx, 'unit', e.target.value)}
                      style={{ width: 70 }}
                      aria-label={`Ingredient unit ${idx+1}`}
                    />
                    {newRecipe.ingredients.length > 1 && (
                      <button className="btn ghost" type="button" style={{ padding: '6px 10px' }} onClick={() => handleRemoveIngredient(idx)} aria-label={`Remove ingredient ${idx+1}`}>×</button>
                    )}
                  </div>
                ))}
                <button className="btn ghost" type="button" style={{ marginTop: 4 }} onClick={handleAddIngredient} aria-label="Add ingredient">+ Add Ingredient</button>
              </div>
              <div>
                <div className="label" style={{ marginBottom: 4 }}>Instructions / Steps</div>
                {newRecipe.method.map((step, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 6, alignItems: 'center' }}>
                    <textarea
                      className="input"
                      placeholder={`Step ${idx+1}`}
                      value={step}
                      onChange={e => handleMethodChange(idx, e.target.value)}
                      style={{ minHeight: 36, flex: 1 }}
                      aria-label={`Step ${idx+1}`}
                    />
                    {newRecipe.method.length > 1 && (
                      <button className="btn ghost" type="button" style={{ padding: '6px 10px' }} onClick={() => handleRemoveStep(idx)} aria-label={`Remove step ${idx+1}`}>×</button>
                    )}
                  </div>
                ))}
                <button className="btn ghost" type="button" style={{ marginTop: 4 }} onClick={handleAddStep} aria-label="Add step">+ Add Step</button>
              </div>
              <textarea
                className="input"
                placeholder="Notes (optional)"
                value={newRecipe.notes}
                onChange={e => setNewRecipe(r => ({ ...r, notes: e.target.value }))}
                style={{ minHeight: 36 }}
                aria-label="Notes"
              />
              <div style={{ display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
                <button className="btn" style={{ minWidth: 100 }} onClick={handleSave} disabled={!newRecipe.name.trim()}>Save</button>
                <button className="btn ghost" style={{ minWidth: 100 }} onClick={handleCancel}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        <div className="grid" role="list">
          {filtered.length === 0 ? (
            <div style={{ gridColumn: "1/-1", color: "#bdbdbd", fontSize: 18, padding: 32 }}>
              No recipes found.
            </div>
          ) : filtered.map((r) => (
            <Link
              key={r.id}
              className="card linkcard"
              href={`/recipes/${r.id}`}
              role="listitem"
              tabIndex={0}
              aria-label={`Open recipe: ${r.name}`}
            >
              <div className="cardHeader">
                <div className="kicker">Recipe</div>
                <div className="chev" aria-hidden="true">→</div>
              </div>
              <div className="cardTitle">{highlight(r.name, search)}</div>
              <div className="muted">{highlight(r.subtitle, search)}</div>
              <div className="pillRow">
                <span className="pill">Presets 3.6/5/10/20L</span>
                <span className="pill">Custom size</span>
                <span className="pill">Bottle output</span>
                <span className="pill">Revenue</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
