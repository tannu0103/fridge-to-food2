import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/fridge/Navbar";
import { Hero } from "@/components/fridge/Hero";
import { IngredientBuilder } from "@/components/fridge/IngredientBuilder";
import { GenerateButton } from "@/components/fridge/GenerateButton";
import { RecipeSkeleton } from "@/components/fridge/RecipeSkeleton";
import { ErrorCard } from "@/components/fridge/ErrorCard";
import { RecipeView } from "@/components/fridge/RecipeView";
import { HistoryPanel } from "@/components/fridge/HistoryPanel";
import { Sections } from "@/components/fridge/Sections";
import { Footer } from "@/components/fridge/Footer";
import { useRecipe } from "@/hooks/use-recipe";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { Recipe } from "@/lib/recipe-types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FridgeFusion — AI recipes from what's in your fridge" },
      {
        name: "description",
        content:
          "Turn the ingredients you already have into a beautiful, chef-crafted recipe. FridgeFusion uses AI to generate step-by-step recipes, substitutions and nutrition in seconds.",
      },
      { property: "og:title", content: "FridgeFusion — AI recipes from your fridge" },
      { property: "og:description", content: "Type your ingredients. Get a chef-quality recipe in seconds." },
    ],
  }),
  component: Home,
});

function Home() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [history, setHistory] = useLocalStorage<Recipe[]>("ff-history", []);
  const [favorites, setFavorites] = useLocalStorage<Recipe[]>("ff-favorites", []);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const { loading, recipe, error, generate, reset } = useRecipe();
  const recipeRef = useRef<HTMLDivElement>(null);

  // Whenever a fresh recipe arrives, prepend to history and reveal it
  useEffect(() => {
    if (!recipe) return;
    setSelectedRecipe(recipe);
    setHistory((prev) => {
      const filtered = prev.filter((r) => r.title !== recipe.title);
      return [recipe, ...filtered].slice(0, 12);
    });
    setTimeout(() => recipeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recipe]);

  const handleGenerate = () => generate(ingredients);

  const activeRecipe = selectedRecipe;
  const isFavorite = !!activeRecipe && favorites.some((r) => r.title === activeRecipe.title);

  const toggleFavorite = () => {
    if (!activeRecipe) return;
    setFavorites((prev) =>
      prev.some((r) => r.title === activeRecipe.title)
        ? prev.filter((r) => r.title !== activeRecipe.title)
        : [activeRecipe, ...prev].slice(0, 20),
    );
  };

  const newRecipe = () => {
    setSelectedRecipe(null);
    reset();
    document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <IngredientBuilder items={ingredients} onChange={setIngredients} />
        <GenerateButton onClick={handleGenerate} loading={loading} disabled={ingredients.length === 0} />

        <div ref={recipeRef}>
          {loading && <RecipeSkeleton />}
          {!loading && error && <ErrorCard message={error} onRetry={handleGenerate} />}
          {!loading && !error && activeRecipe && (
            <RecipeView
              recipe={activeRecipe}
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
              onNewRecipe={newRecipe}
              onRegenerate={handleGenerate}
            />
          )}
        </div>

        <HistoryPanel
          history={history}
          favorites={favorites}
          onSelect={(r) => {
            setSelectedRecipe(r);
            setTimeout(() => recipeRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
          }}
          onClearHistory={() => setHistory([])}
        />

        <Sections />
      </main>
      <Footer />
    </div>
  );
}
