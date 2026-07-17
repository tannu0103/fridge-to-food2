import { FiClock, FiHeart, FiTrash2 } from "react-icons/fi";
import type { Recipe } from "@/lib/recipe-types";

interface Props {
  history: Recipe[];
  favorites: Recipe[];
  onSelect: (r: Recipe) => void;
  onClearHistory: () => void;
}

export function HistoryPanel({ history, favorites, onSelect, onClearHistory }: Props) {
  if (!history.length && !favorites.length) return null;

  return (
    <section className="mx-auto mt-16 max-w-5xl px-4">
      <div className="grid gap-6 md:grid-cols-2">
        <Panel
          icon={<FiHeart />}
          title="Favorites"
          empty="Save a recipe with the heart icon to keep it here."
          items={favorites}
          onSelect={onSelect}
        />
        <Panel
          icon={<FiClock />}
          title="Recent recipes"
          empty="Your generated recipes appear here."
          items={history}
          onSelect={onSelect}
          onClear={onClearHistory}
        />
      </div>
    </section>
  );
}

function Panel({
  icon, title, items, empty, onSelect, onClear,
}: {
  icon: React.ReactNode;
  title: string;
  items: Recipe[];
  empty: string;
  onSelect: (r: Recipe) => void;
  onClear?: () => void;
}) {
  return (
    <div className="glass-strong rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
          {icon} {title}
        </h3>
        {onClear && items.length > 0 && (
          <button
            onClick={onClear}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive"
          >
            <FiTrash2 /> Clear
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">{empty}</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {items.slice(0, 6).map((r, i) => (
            <li key={`${r.title}-${i}`}>
              <button
                onClick={() => onSelect(r)}
                className="flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-muted/60"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-lg">
                  🍽️
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{r.title}</div>
                  <div className="truncate text-xs text-muted-foreground">
                    {r.cookTime} · {r.difficulty}
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
