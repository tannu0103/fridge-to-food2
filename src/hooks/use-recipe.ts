import { useCallback, useRef, useState } from "react";
import type { Recipe } from "@/lib/recipe-types";

interface State {
  loading: boolean;
  recipe: Recipe | null;
  error: string | null;
}

export function useRecipe() {
  const [state, setState] = useState<State>({ loading: false, recipe: null, error: null });
  const reqIdRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  const generate = useCallback(async (ingredients: string[], servings = 2) => {
    if (!ingredients.length) {
      setState({ loading: false, recipe: null, error: "Add at least one ingredient." });
      return;
    }
    // Cancel any in-flight request
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const myId = ++reqIdRef.current;

    setState({ loading: true, recipe: null, error: null });
    try {
      const res = await fetch("/api/recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients, servings }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({ error: "Invalid response" }));
      if (myId !== reqIdRef.current) return; // stale
      if (!res.ok || !data.recipe) {
        setState({ loading: false, recipe: null, error: data.error ?? "Failed to generate recipe." });
        return;
      }
      setState({ loading: false, recipe: data.recipe as Recipe, error: null });
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      if (myId !== reqIdRef.current) return;
      setState({ loading: false, recipe: null, error: (err as Error).message || "Network error." });
    }
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setState({ loading: false, recipe: null, error: null });
  }, []);

  return { ...state, generate, reset };
}
