import { useMemo, useState, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiPlus, FiTrash2 } from "react-icons/fi";

const SUGGESTIONS = [
  "Eggs", "Milk", "Cheese", "Tomato", "Onion", "Garlic", "Bread", "Butter",
  "Chicken", "Rice", "Pasta", "Spinach", "Potato", "Carrot", "Bell Pepper",
  "Mushroom", "Broccoli", "Lemon", "Yogurt", "Beef", "Shrimp", "Basil",
  "Olive Oil", "Flour", "Sugar", "Salt", "Pepper", "Cream", "Tofu", "Beans",
];

const EMOJI: Record<string, string> = {
  eggs: "🥚", milk: "🥛", cheese: "🧀", tomato: "🍅", onion: "🧅", garlic: "🧄",
  bread: "🍞", butter: "🧈", chicken: "🍗", rice: "🍚", pasta: "🍝", spinach: "🥬",
  potato: "🥔", carrot: "🥕", "bell pepper": "🫑", mushroom: "🍄", broccoli: "🥦",
  lemon: "🍋", yogurt: "🥛", beef: "🥩", shrimp: "🍤", basil: "🌿", "olive oil": "🫒",
  flour: "🌾", sugar: "🍬", salt: "🧂", pepper: "🌶️", cream: "🥛", tofu: "🍥", beans: "🫘",
};

function emojiFor(name: string) {
  return EMOJI[name.toLowerCase()] ?? "🥗";
}

interface Props {
  items: string[];
  onChange: (items: string[]) => void;
}

export function IngredientBuilder({ items, onChange }: Props) {
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);

  const suggestions = useMemo(() => {
    const q = input.trim().toLowerCase();
    if (!q) return [];
    return SUGGESTIONS.filter(
      (s) => s.toLowerCase().includes(q) && !items.some((i) => i.toLowerCase() === s.toLowerCase()),
    ).slice(0, 6);
  }, [input, items]);

  const addItem = (raw: string) => {
    const value = raw.trim();
    if (!value) return;
    if (items.some((i) => i.toLowerCase() === value.toLowerCase())) return;
    onChange([...items, value]);
    setInput("");
  };

  const remove = (name: string) => onChange(items.filter((i) => i !== name));

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addItem(input);
    } else if (e.key === "Backspace" && !input && items.length) {
      onChange(items.slice(0, -1));
    }
  };

  return (
    <div id="builder" className="mx-auto w-full max-w-3xl px-4">
      <div className="glass-strong rounded-3xl p-6 md:p-8">
        <label htmlFor="ing-input" className="mb-3 block text-sm font-semibold text-muted-foreground">
          Your fridge inventory
        </label>

        <div className="relative">
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-background/60 p-3 focus-within:ring-2 focus-within:ring-ring">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.span
                  key={item}
                  layout
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[image:var(--gradient-primary)] px-3 py-1.5 text-sm font-medium text-primary-foreground shadow-sm"
                >
                  <span>{emojiFor(item)}</span>
                  {item}
                  <button
                    onClick={() => remove(item)}
                    aria-label={`Remove ${item}`}
                    className="rounded-full p-0.5 hover:bg-white/20"
                  >
                    <FiX className="h-3.5 w-3.5" />
                  </button>
                </motion.span>
              ))}
            </AnimatePresence>

            <input
              id="ing-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              placeholder={items.length ? "Add another…" : "Type an ingredient and press Enter"}
              className="min-w-[160px] flex-1 bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground"
              aria-label="Add ingredient"
            />

            {input && (
              <button
                onClick={() => addItem(input)}
                aria-label="Add ingredient"
                className="grid h-8 w-8 place-items-center rounded-full bg-secondary text-secondary-foreground"
              >
                <FiPlus />
              </button>
            )}
          </div>

          <AnimatePresence>
            {focused && suggestions.length > 0 && (
              <motion.ul
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="glass-strong absolute z-20 mt-2 w-full overflow-hidden rounded-2xl p-1"
              >
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => addItem(s)}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-accent hover:text-accent-foreground"
                    >
                      <span className="text-lg">{emojiFor(s)}</span> {s}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            {items.length} ingredient{items.length === 1 ? "" : "s"} · Press Enter to add
          </p>
          {items.length > 0 && (
            <button
              onClick={() => onChange([])}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:text-destructive"
            >
              <FiTrash2 /> Clear all
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export { emojiFor };
