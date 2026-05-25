import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function useCounter(target: number, duration = 1800, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setValue(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

function Stat({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const v = useCounter(value, 1800, inView);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl font-bold sm:text-5xl">
        <span className="text-gradient">{v.toLocaleString("fr-FR")}</span>
        {suffix && <span className="text-gradient">{suffix}</span>}
      </div>
      <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

export function StatsCounter() {
  const stats = [
    { value: 3, label: "Branches LYNS" },
    { value: 100, suffix: "+", label: "Projets livrés" },
    { value: 15000, suffix: "+", label: "Jeunes à former d'ici 2030" },
    { value: 2023, label: "Depuis" },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-2 gap-8 rounded-2xl glass-strong p-8 md:grid-cols-4 md:p-10"
    >
      {stats.map((s) => (
        <Stat key={s.label} {...s} />
      ))}
    </motion.div>
  );
}
