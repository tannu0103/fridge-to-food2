import { motion } from "framer-motion";
import { FiEdit3, FiCpu, FiCheckCircle } from "react-icons/fi";

const STEPS = [
  { icon: FiEdit3, title: "List your ingredients", body: "Type what's in your fridge — we'll autocomplete common items." },
  { icon: FiCpu, title: "AI crafts the recipe", body: "Google Gemini structures a chef-quality recipe in seconds." },
  { icon: FiCheckCircle, title: "Cook with confidence", body: "Follow interactive steps, scale servings, save favorites." },
];

const FEATURES = [
  { icon: "🧠", title: "Structured AI output", body: "Never raw text. Always beautifully rendered." },
  { icon: "🔁", title: "Smart substitutions", body: "Out of cheese? We suggest paneer, tofu, mozzarella." },
  { icon: "⚖️", title: "Auto-scaled servings", body: "Adjust portions and quantities recalculate live." },
  { icon: "❤️", title: "Favorites & history", body: "Save recipes and revisit anything you cooked." },
  { icon: "🌙", title: "Light & dark", body: "A gorgeous UI in whichever mode you prefer." },
  { icon: "🖨️", title: "Print or copy", body: "Take your recipe offline in one tap." },
];

export function Sections() {
  return (
    <div className="mx-auto max-w-6xl space-y-24 px-4 py-24">
      <section id="how">
        <SectionHead eyebrow="How it works" title="From fridge to feast in three steps" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-strong rounded-3xl p-8"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground">
                <s.icon />
              </div>
              <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Step {i + 1}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="features">
        <SectionHead eyebrow="Features" title="Everything a hungry cook needs" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass rounded-3xl p-6"
            >
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="about" className="glass-strong rounded-3xl px-6 py-12 text-center md:px-16">
        <SectionHead eyebrow="About" title="Made for the everyday chef" />
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-muted-foreground">
          FridgeFusion turns leftover ingredients into inspired meals. Powered by Google's Gemini
          model, we structure every response as validated JSON so the interface stays beautiful,
          fast, and never breaks.
        </p>
      </section>
    </div>
  );
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</div>
      <h2 className="mt-3 text-balance font-display text-3xl font-bold md:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
    </div>
  );
}
