import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";

interface Props {
  message: string;
  onRetry?: () => void;
}

export function ErrorCard({ message, onRetry }: Props) {
  return (
    <div className="mx-auto mt-8 max-w-2xl px-4">
      <div className="glass-strong flex items-start gap-4 rounded-3xl border border-destructive/30 p-6">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-destructive/15 text-destructive">
          <FiAlertTriangle className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-display text-lg font-semibold">Something went wrong</h3>
          <p className="mt-1 text-sm text-muted-foreground">{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-90"
            >
              <FiRefreshCw /> Try again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
