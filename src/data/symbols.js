import { Wheat, Milk, Egg, Nut, Bean, Fish, Shell, Beef, Ham, Drumstick, Wine, Flame } from 'lucide-vue-next';

// Recipe symbols. Every symbol says what the recipe contains (never what it is free of),
// so a card never shows "gluten-free" next to an egg. `tone` sets the LED colour:
// saffron = contains, orange = spicy.
export const SYMBOLS = [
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

// Defaults for the example recipe (spaghetti: wheat; pecorino: dairy).
export const PRESET_SYMBOLS = {
  carbonara: ['gluten', 'dairy', 'eggs', 'pork'],
};
