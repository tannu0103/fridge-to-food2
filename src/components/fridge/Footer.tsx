export function Footer() {
  return (
    <footer className="border-t border-border/50 px-4 py-10 text-center text-sm text-muted-foreground">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-center gap-2 font-display text-lg font-bold">
          <span>🍳</span>
          <span className="gradient-text">FridgeFusion</span>
        </div>
        <p className="mt-3">
          Cooked up with AI · {new Date().getFullYear()} · Powered by Google Gemini
        </p>
      </div>
    </footer>
  );
}
