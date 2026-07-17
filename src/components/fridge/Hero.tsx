import { motion } from "framer-motion";
import heroPlate from "@/assets/hero-plate.jpg";
import bowlSauce from "@/assets/bowl-sauce.jpg";
import bowlStirfry from "@/assets/bowl-stirfry.jpg";
import bowlSteamer from "@/assets/bowl-steamer.jpg";
import scatterHerbs from "@/assets/scatter-herbs.png";
import scatterTomato from "@/assets/scatter-tomato.png";
import scatterSpices from "@/assets/scatter-spices.png";

const floaters = [
  { src: scatterSpices, alt: "spices",    className: "top-[-3%] left-[-4%] w-32 md:w-40 -rotate-6 opacity-90",  dur: 8 },
  { src: scatterHerbs,  alt: "fresh herbs", className: "bottom-[-4%] left-[-3%] w-28 md:w-36 rotate-6 opacity-90", dur: 9 },
  { src: scatterTomato, alt: "tomatoes",  className: "top-[6%] right-[-2%] w-20 md:w-24 rotate-6 opacity-90",  dur: 7 },
  { src: scatterHerbs,  alt: "herbs",     className: "bottom-[4%] right-[38%] w-16 md:w-24 -rotate-12 opacity-70", dur: 10 },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Scattered ingredient photography (parallax-style floaters) */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        {floaters.map((f, i) => (
          <motion.img
            key={i}
            src={f.src}
            alt=""
            className={`absolute ${f.className}`}
            animate={{ y: [0, -18, 0], rotate: [0, 4, -3, 0] }}
            transition={{ duration: f.dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
            loading="lazy"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pt-8 pb-20 md:pb-28 lg:grid-cols-2 lg:gap-6 lg:px-12">
        {/* Left: editorial copy */}
        <div className="relative">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-6 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-primary" />
            AI recipes from your fridge
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-6xl leading-[1.02] text-foreground md:text-7xl lg:text-[5.5rem]"
          >
            Take a taste,
            <br />
            <span className="italic font-normal">Come cook with us.</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 font-display text-2xl italic text-foreground/80"
          >
            Life is endlessly delicious.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 max-w-md text-[15px] font-light leading-relaxed text-muted-foreground"
          >
            Tell FridgeFusion what's already in your kitchen. In seconds, our AI plates up a
            chef-crafted recipe — with substitutions, cook mode and nutrition, styled for a
            slow, well-set table.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 flex items-center gap-6"
          >
            <a
              href="#builder"
              className="btn-hero inline-flex items-center gap-2 rounded-full px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.25em]"
            >
              Explore Now
            </a>
            <a href="#how" className="text-xs font-medium uppercase tracking-[0.28em] text-muted-foreground hover:text-primary transition-colors">
              How it works →
            </a>
          </motion.div>
        </div>

        {/* Right: dish orbit */}
        <div className="relative mx-auto flex min-h-[520px] w-full max-w-[640px] items-center justify-center md:min-h-[640px]">
          {/* Dashed orbit ring */}
          <div className="pointer-events-none absolute h-[92%] w-[92%] rounded-full border border-dashed border-foreground/15 animate-orbit" />
          <div className="pointer-events-none absolute h-[68%] w-[68%] rounded-full border border-dashed border-foreground/10" />

          {/* Hero plate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="ring-plate relative z-10 h-[300px] w-[300px] md:h-[420px] md:w-[420px]"
          >
            <img
              src={heroPlate}
              alt="Chef-crafted dumplings with fresh herbs on a white ceramic plate"
              className="h-full w-full object-cover"
              width={840}
              height={840}
            />
          </motion.div>

          {/* Satellite bowls */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="ring-plate absolute -top-2 right-2 z-20 h-24 w-24 md:h-32 md:w-32"
            style={{ borderWidth: 6 }}
          >
            <img src={bowlSauce} alt="Chili basil dipping sauce" className="h-full w-full object-cover" loading="lazy" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="ring-plate absolute -bottom-4 -left-4 z-20 h-28 w-28 md:h-40 md:w-40"
            style={{ borderWidth: 6 }}
          >
            <img src={bowlStirfry} alt="Colorful vegetable stir-fry" className="h-full w-full object-cover" loading="lazy" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="ring-plate absolute top-1/2 -right-4 z-20 h-20 w-20 md:h-28 md:w-28"
            style={{ borderWidth: 6 }}
          >
            <img src={bowlSteamer} alt="Bamboo steamer of dumplings" className="h-full w-full object-cover" loading="lazy" />
          </motion.div>

          {/* Small accent dot (from reference) */}
          <div className="absolute right-1/3 top-4 z-30 grid h-11 w-11 place-items-center rounded-full bg-white shadow-lg ring-1 ring-black/5">
            <span className="h-2 w-2 rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}
