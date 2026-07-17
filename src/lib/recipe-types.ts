export interface RecipeIngredient {
  name: string;
  quantity: string;
  optional: boolean;
  substitutions: string[];
}

export interface RecipeStep {
  id: number;
  instruction: string;
}

export interface RecipeNutrition {
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
}

export interface Recipe {
  title: string;
  description: string;
  servings: number;
  cookTime: string;
  difficulty: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  nutrition: RecipeNutrition;
  tips: string[];
}
