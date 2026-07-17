import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FiClock, FiUsers, FiZap, FiHeart, FiCopy, FiPrinter,
  FiRefreshCw, FiMinus, FiPlus, FiCheck,
} from "react-icons/fi";
import type { Recipe } from "@/lib/recipe-types";
import { scaleIngredients } from "@/lib/scale-ingredients";
import { emojiFor } from "./IngredientBuilder";

interface Props {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onNewRecipe: () => void;
  onRegenerate: () => void;
}

export function RecipeView({ recipe, isFavorite, onToggleFavorite, onNewRecipe, onRegenerate }: Props) {
  const [servings, setServings] = useState(recipe.servings || 2);
  const [checkedIng, setCheckedIng] = useState<Set<number>>(new Set());
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);

  const scaled = useMemo(
    () => scaleIngredients(recipe.ingredients, recipe.servings || 2, servings),
    [recipe.ingredients, recipe.servings, servings],
  );

  const stepProgress = recipe.steps.length
    ? Math.round((checkedSteps.size / recipe.steps.length) * 100)
    : 0;

  const toggleSet = (set: Set<number>, id: number, setter: (s: Set<number>) => void) => {
    const next = new Set(set);
    next.has(id) ? next.delete(id) : next.add(id);
    setter(next);
  };

  const copyRecipe = async () => {
    const text = [
      recipe.title,
      recipe.description,
      "",
      "Ingredients:",
      ...scaled.map((i) => `- ${i.quantity} ${i.name}${i.optional ? " (optional)" : ""}`),
      "",
      "Steps:",
      ...recipe.steps.map((s) => `${s.id}. ${s.instruction}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const badges = [
    { icon: FiClock, label: recipe.cookTime || "—", sub: "Cook time" },
    { icon: FiUsers, label: `${servings}`, sub: "Servings" },
    { icon: FiZap, label: recipe.nutrition?.calories || "—", sub: "Calories" },
    { icon: "✨", label: recipe.difficulty || "Easy", sub: "Difficulty" },
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mt-12 max-w-4xl px-4 print:mt-0 print:max-w-none print:px-0"
    >
      {/* Hero */}
      <div className="glass-strong overflow-hidden rounded-3xl">
        <div className="relative flex h-56 items-center justify-center bg-[image:var(--gradient-primary)] md:h-64">
          <div className="text-8xl md:text-9xl drop-shadow-2xl" aria-hidden>🍽️</div>
          <div className="absolute right-4 top-4 flex gap-2 print:hidden">
            <button
              onClick={onToggleFavorite}
              aria-label="Save to favorites"
              className={`glass grid h-11 w-11 place-items-center rounded-full transition ${isFavorite ? "text-destructive" : ""}`}
            >
              <FiHeart className={isFavorite ? "fill-current" : ""} />
            </button>
          </div>
        </div>

        <div className="p-6 md:p-10">
          <h2 className="text-balance font-display text-3xl font-bold md:text-4xl">{recipe.title}</h2>
          <p className="mt-3 text-pretty text-muted-foreground">{recipe.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {badges.map((b, i) => (
              <div key={i} className="glass rounded-2xl p-4 text-center">
                <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-accent text-accent-foreground">
                  {typeof b.icon === "string" ? b.icon : <b.icon />}
                </div>
                <div className="mt-2 font-display text-lg font-bold">{b.label}</div>
                <div className="text-xs uppercase tracking-wide text-muted-foreground">{b.sub}</div>
              </div>
            ))}
          </div>

          {/* Serving slider */}
          <div className="mt-6 flex items-center justify-between rounded-2xl bg-muted/50 p-4">
            <div>
              <div className="text-sm font-semibold">Adjust servings</div>
              <div className="text-xs text-muted-foreground">Ingredients scale automatically</div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setServings((s) => Math.max(1, s - 1))}
                aria-label="Decrease servings"
                className="grid h-9 w-9 place-items-center rounded-full bg-background shadow-sm"
              >
                <FiMinus />
              </button>
              <span className="w-8 text-center font-display text-xl font-bold">{servings}</span>
              <button
                onClick={() => setServings((s) => Math.min(12, s + 1))}
                aria-label="Increase servings"
                className="grid h-9 w-9 place-items-center rounded-full bg-background shadow-sm"
              >
                <FiPlus />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Ingredients + Steps */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* Ingredients checklist */}
        <section className="glass-strong rounded-3xl p-6">
          <h3 className="font-display text-xl font-semibold">Ingredients</h3>
          <ul className="mt-4 space-y-2">
            {scaled.map((ing, idx) => {
              const checked = checkedIng.has(idx);
              return (
                <li key={idx}>
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl p-3 transition hover:bg-muted/60 ${checked ? "opacity-60" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSet(checkedIng, idx, setCheckedIng)}
                      className="mt-1 h-5 w-5 shrink-0 accent-[oklch(var(--primary))]"
                    />
                    <div className="flex-1">
                      <div className={`text-sm font-medium ${checked ? "line-through" : ""}`}>
                        <span className="mr-2">{emojiFor(ing.name)}</span>
                        <span className="font-semibold">{ing.quantity}</span> {ing.name}
                        {ing.optional && (
                          <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase text-accent-foreground">
                            optional
                          </span>
                        )}
                      </div>
                      {ing.substitutions?.length > 0 && (
                        <div className="mt-1 text-xs text-muted-foreground">
                          No {ing.name}? Try:{" "}
                          {ing.substitutions.map((s, i) => (
                            <span key={i} className="mr-1 inline-block rounded-full bg-secondary/15 px-2 py-0.5 text-secondary">
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Cooking mode */}
        <section className="glass-strong rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold">Cook mode</h3>
            <span className="text-xs font-medium text-muted-foreground">{stepProgress}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full bg-[image:var(--gradient-primary)]"
              animate={{ width: `${stepProgress}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>

          <ol className="mt-5 space-y-3">
            {recipe.steps.map((step) => {
              const done = checkedSteps.has(step.id);
              return (
                <li key={step.id}>
                  <button
                    onClick={() => toggleSet(checkedSteps, step.id, setCheckedSteps)}
                    className={`flex w-full items-start gap-3 rounded-2xl p-3 text-left transition hover:bg-muted/60 ${done ? "opacity-60" : ""}`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition ${
                        done ? "bg-secondary text-secondary-foreground" : "bg-[image:var(--gradient-primary)] text-primary-foreground"
                      }`}
                    >
                      {done ? <FiCheck /> : step.id}
                    </span>
                    <p className={`flex-1 text-sm leading-relaxed ${done ? "line-through" : ""}`}>
                      {step.instruction}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      {/* Nutrition + tips */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="glass-strong rounded-3xl p-6">
          <h3 className="font-display text-xl font-semibold">Nutrition</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {(["calories", "protein", "carbs", "fat"] as const).map((k) => (
              <div key={k} className="rounded-2xl bg-muted/50 p-4">
                <div className="text-xs uppercase tracking-wide text-muted-foreground">{k}</div>
                <div className="mt-1 font-display text-xl font-bold">{recipe.nutrition?.[k] || "—"}</div>
              </div>
            ))}
          </div>
        </section>

        {recipe.tips?.length > 0 && (
          <section className="glass-strong rounded-3xl p-6">
            <h3 className="font-display text-xl font-semibold">Chef's tips</h3>
            <ul className="mt-4 space-y-2">
              {recipe.tips.map((tip, i) => (
                <li key={i} className="flex gap-3 rounded-xl bg-accent/40 p-3 text-sm">
                  <span>💡</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap justify-center gap-3 print:hidden">
        <button
          onClick={onRegenerate}
          className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
        >
          <FiRefreshCw /> Regenerate
        </button>
        <button
          onClick={onNewRecipe}
          className="btn-hero inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
        >
          ✨ New recipe
        </button>
        <button
          onClick={copyRecipe}
          className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
        >
          {copied ? <FiCheck /> : <FiCopy />} {copied ? "Copied!" : "Copy"}
        </button>
        <button
          onClick={() => window.print()}
          className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
        >
          <FiPrinter /> Print / PDF
        </button>
      </div>
    </motion.article>
  );
}
