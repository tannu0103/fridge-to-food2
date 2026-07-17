import type { RecipeIngredient } from "./recipe-types";

// Extract leading numeric portion (int, decimal, or simple fraction like "1/2" or "1 1/2")
function parseQty(qty: string): { value: number | null; unit: string; prefix: string } {
  const trimmed = qty.trim();
  const match = trimmed.match(/^([\d]+\s+\d+\/\d+|\d+\/\d+|\d*\.?\d+)\s*(.*)$/);
  if (!match) return { value: null, unit: trimmed, prefix: "" };
  const numStr = match[1];
  let value: number;
  if (numStr.includes(" ")) {
    const [whole, frac] = numStr.split(/\s+/);
    const [n, d] = frac.split("/").map(Number);
    value = Number(whole) + n / d;
  } else if (numStr.includes("/")) {
    const [n, d] = numStr.split("/").map(Number);
    value = n / d;
  } else {
    value = parseFloat(numStr);
  }
  return { value, unit: match[2], prefix: "" };
}

function formatValue(v: number): string {
  const rounded = Math.round(v * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, "");
}

export function scaleIngredients(
  ingredients: RecipeIngredient[],
  originalServings: number,
  newServings: number,
): RecipeIngredient[] {
  if (!originalServings || originalServings <= 0) return ingredients;
  const factor = newServings / originalServings;
  return ingredients.map((ing) => {
    const { value, unit } = parseQty(ing.quantity || "");
    if (value === null) return ing;
    return { ...ing, quantity: `${formatValue(value * factor)}${unit ? ` ${unit}` : ""}`.trim() };
  });
}
