import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Target, Eye, Heart, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { COMPANY } from "@/lib/constants";
import ceoImg from "@/assets/ceo-portrait.jpg";

export const Route = createFileRoute("/a-propos")({
  component: AboutPage,
});

const timeline = [
  { year: "2023", title: "Naissance de LYNS", desc: "Création de l'entreprise par NABALOUM Dieudonné avec une vision : démocratiser le numérique au Burkina Faso." },
  { year: "2024", title: "Lancement des branches", desc: "Structuration en trois pôles : LYNS TECH, LYNS DESIGN, LYNS SHOP pour couvrir l'écosystème digital." },
  { year: "2025", title: "Premiers programmes de formation", desc: "Mise en place de cursus TIC, design et marketing digital pour la jeunesse burkinabè." },
  { year: "2030", title: "Cap : 15 000 jeunes formés", desc: "L'horizon : faire de la jeunesse burkinabè une force du numérique africain." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-28 lg:px-8">
        <SectionHeading
          eyebrow="À propos"
          title={<>L'histoire d'une <span className="text-gradient">vision</span></>}
          subtitle={`Depuis ${COMPANY.founded}, LYNS construit dans l'ombre un avenir numérique plus inclusif pour le Burkina Faso et au-delà.`}
        />
      </section>

      {/* MISSION / VISION / VALEURS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Eye, title: "Vision", text: "Faire de l'Afrique francophone un pôle d'innovation numérique porté par sa jeunesse." },
            { icon: Target, title: "Mission", text: "Former, équiper et accompagner les talents et les entreprises dans leur transformation digitale." },
            { icon: Heart, title: "Valeurs", text: "Innovation, intégrité, excellence, proximité et impact social mesurable." },
          ].map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-8"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary glow">
                <v.icon className="h-5 w-5 text-white" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold">{v.title}</h3>
              <p className="mt-3 text-muted-foreground">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PDG */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative max-w-md mx-auto"
          >
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-primary opacity-40 blur-2xl" />
            <div className="rounded-2xl overflow-hidden glass-strong p-2">
              <img src={ceoImg} alt={`Portrait de ${COMPANY.ceo}, PDG de LYNS`} loading="lazy" width={800} height={960} className="rounded-xl w-full" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
              Le fondateur
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {COMPANY.ceo}
            </h2>
            <p className="mt-2 text-primary font-medium">Président-Directeur Général, LYNS</p>
            <p className="mt-6 text-muted-foreground">
              Visionnaire et entrepreneur engagé, NABALOUM Dieudonné a fondé LYNS avec la conviction
              profonde que le numérique est le levier le plus puissant pour transformer durablement
              l'avenir de la jeunesse africaine.
            </p>
            <ul className="mt-6 space-y-2">
              {[
                "Démocratiser l'accès aux technologies au Burkina Faso",
                "Former les talents de demain — sans laisser personne derrière",
                "Faire de l'innovation locale un moteur d'employabilité",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* CHRONOLOGIE */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Chronologie"
          title={<>De {COMPANY.founded} à <span className="text-gradient">demain</span></>}
        />
        <div className="mt-16 relative max-w-3xl mx-auto">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative mb-10 sm:w-1/2 ${i % 2 === 0 ? "sm:pr-10" : "sm:ml-auto sm:pl-10"}`}
            >
              <span className={`absolute top-3 grid h-8 w-8 place-items-center rounded-full bg-gradient-primary glow text-xs font-bold text-white
                left-0 -translate-x-1/2 sm:left-auto
                ${i % 2 === 0 ? "sm:-right-4 sm:translate-x-1/2" : "sm:-left-4 sm:-translate-x-1/2"}`}>
                •
              </span>
              <div className="glass rounded-2xl p-6 ml-10 sm:ml-0">
                <div className="text-sm font-bold text-gradient">{t.year}</div>
                <h3 className="mt-1 font-display text-lg font-bold">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
