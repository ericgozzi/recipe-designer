// 'qb' = "quanto basta" / to taste: no quantity is shown, the label comes from t('unitQb').
export const UNIT_OPTIONS = ['g', 'kg', 'ml', 'l', 'pcs', 'tbsp', 'tsp', 'cup', 'pinch', 'cloves', 'qb'];

// What a recipe yields: servings, pieces, a weight or a volume. Amounts scale by the ratio
// of the cook-for quantity to the recipe quantity, whatever the unit.
export const YIELD_UNITS = ['servings', 'pcs', 'g', 'kg', 'ml', 'dl', 'l'];
/** Units counted in whole numbers: steps of 1, no decimals. */
export const COUNT_YIELDS = ['servings', 'pcs'];
