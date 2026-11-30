import scheduleData from "../data/lunch-schedule.json";

export interface RecipeFields {
  name: string;
  category: "Breakfast" | "Lunch" | "Dinner" | "Snack" | "Dessert";
  serving: string;
  desc: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  order: number;
}

export const MACRO_CAPS = scheduleData.macroBenchmarks;

export const GOAL_RULES = [
  {
    label: "High Protein",
    test: (r: RecipeFields) =>
      r.protein >= 15 || (r.kcal > 0 && (r.protein * 4) / r.kcal >= 0.18),
  },
  {
    label: "Light ≤300 kcal",
    test: (r: RecipeFields) => r.kcal <= 300,
  },
  {
    label: "Low Fat",
    test: (r: RecipeFields) => r.fat <= 7,
  },
  {
    label: "Low Carb",
    test: (r: RecipeFields) => r.carbs <= 30,
  },
] as const;

export function getGoals(recipe: RecipeFields): string[] {
  return GOAL_RULES.filter((rule) => rule.test(recipe)).map((rule) => rule.label);
}

export function macroBlocks(grams: number, cap: number): number {
  if (grams <= 0 || cap <= 0) return 0;
  return Math.min(10, Math.max(1, Math.round((grams / cap) * 10)));
}
