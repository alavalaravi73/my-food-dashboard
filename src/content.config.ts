import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const recipes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/recipes" }),
  schema: z.object({
    name: z.string(),
    category: z.enum(["Breakfast", "Lunch", "Dinner", "Snack", "Dessert"]),
    serving: z.string(),
    desc: z.string(),
    kcal: z.number().nonnegative(),
    protein: z.number().nonnegative(),
    carbs: z.number().nonnegative(),
    fat: z.number().nonnegative(),
    order: z.number().int().nonnegative(),
  }),
});

export const collections = { recipes };
