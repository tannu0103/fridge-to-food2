import { motion } from "framer-motion";
import { FiLoader } from "react-icons/fi";

interface Props {
  onClick: () => void;
  loading: boolean;
  disabled?: boolean;
}

export function GenerateButton({ onClick, loading, disabled }: Props) {
  return (
    <div className="mx-auto mt-6 flex max-w-3xl justify-center px-4">
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onClick}
        disabled={loading || disabled}
        className="btn-hero group inline-flex min-w-[240px] items-center justify-center gap-3 rounded-full px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <FiLoader className="animate-spin" />
            Cooking up ideas…
          </>
        ) : (
          <>Plate my recipe →</>
        )}
      </motion.button>
    </div>
  );
}
