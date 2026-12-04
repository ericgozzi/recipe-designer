import { Vegan, Leaf, Wheat, Milk, Egg, Nut, Bean, Fish, Shell, Beef, Ham, Drumstick, Wine, Flame } from 'lucide-vue-next';

// Recipe symbols. The diet symbols (green) say what a recipe is suitable for; every other
// symbol says what the recipe contains, never what it is free of. `tone` sets the LED
// colour: green = diet, saffron = contains, orange = spicy.
export const SYMBOLS = [
  { key: 'vegan', icon: Vegan, tone: 'green' },
  { key: 'vegetarian', icon: Leaf, tone: 'green' },
  { key: 'gluten', icon: Wheat, tone: 'saffron' },
  { key: 'dairy', icon: Milk, tone: 'saffron' },
  { key: 'eggs', icon: Egg, tone: 'saffron' },
  { key: 'nuts', icon: Nut, tone: 'saffron' },
  { key: 'soy', icon: Bean, tone: 'saffron' },
  { key: 'fish', icon: Fish, tone: 'saffron' },
  { key: 'shellfish', icon: Shell, tone: 'saffron' },
  { key: 'meat', icon: Beef, tone: 'saffron' },
  { key: 'pork', icon: Ham, tone: 'saffron' },
  { key: 'poultry', icon: Drumstick, tone: 'saffron' },
  { key: 'alcohol', icon: Wine, tone: 'saffron' },
  { key: 'spicy', icon: Flame, tone: 'orange' },
];

export const SYMBOL_KEYS = SYMBOLS.map((s) => s.key);

// What each diet rules out. A diet symbol can't be on while one of these is on.
const ANIMAL = ['fish', 'shellfish', 'meat', 'pork', 'poultry'];
export const DIET_EXCLUDES = {
  vegetarian: ANIMAL,
  vegan: ['dairy', 'eggs', ...ANIMAL],
};
// A vegan recipe is also vegetarian.
const DIET_IMPLIES = { vegan: ['vegetarian'] };

/** The symbols already on that stop `key` from being turned on (empty when it is allowed). */
export function symbolConflicts(key, symbols) {
  return (DIET_EXCLUDES[key] || []).filter((k) => symbols.includes(k));
}

/**
 * The symbol list after turning `key` on or off, kept consistent: turning a diet on also
 * turns on what it implies; turning on something a diet rules out turns that diet off;
 * turning vegetarian off turns vegan off. A diet that conflicts is not turned on.
 */
export function toggledSymbols(symbols, key) {
  const on = new Set(symbols);
  if (on.has(key)) {
    on.delete(key);
    for (const [diet, implied] of Object.entries(DIET_IMPLIES)) if (implied.includes(key)) on.delete(diet);
  } else {
    if (symbolConflicts(key, symbols).length) return symbols;
    on.add(key);
    (DIET_IMPLIES[key] || []).forEach((k) => on.add(k));
    for (const [diet, excluded] of Object.entries(DIET_EXCLUDES)) if (excluded.includes(key)) on.delete(diet);
  }
  return SYMBOL_KEYS.filter((k) => on.has(k)); // stable order
}

/** Cleans a saved list: known keys only, no diet next to something it rules out. */
export function sanitizeSymbols(list) {
  const on = SYMBOL_KEYS.filter((k) => list.includes(k));
  return on.filter((k) => !symbolConflicts(k, on).length);
}

// Defaults for the example recipe (spaghetti: wheat; pecorino: dairy).
export const PRESET_SYMBOLS = {
  carbonara: ['gluten', 'dairy', 'eggs', 'pork'],
};
