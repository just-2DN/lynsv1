import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Code2, Palette, ShoppingBag, Rocket, Users, Zap, HeartHandshake, GraduationCap } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StatsCounter } from "@/components/site/StatsCounter";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/constants";
import heroBg from "@/assets/hero-bg.jpg";
import techImg from "@/assets/service-tech.jpg";
import designImg from "@/assets/service-design.jpg";
import shopImg from "@/assets/service-shop.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const branches = [
  {
    slug: "lyns-tech",
    name: "LYNS TECH",
    tagline: "Solutions technologiques innovantes",
    desc: "Sites web, applications mobiles, réseaux WiFi, hébergement, sécurité informatique et maintenance.",
    icon: Code2,
    img: techImg,
  },
  {
    slug: "lyns-design",
    name: "LYNS DESIGN",
    tagline: "Identité visuelle qui marque",
    desc: "Branding, logos, flyers, affiches publicitaires, visuels réseaux sociaux et montage photo.",
    icon: Palette,
    img: designImg,
  },
  {
    slug: "lyns-shop",
    name: "LYNS SHOP",
    tagline: "Le commerce qui se digitalise",
    desc: "E-commerce, marketing digital, publicité en ligne et stratégies réseaux sociaux performantes.",
    icon: ShoppingBag,
    img: shopImg,
  },
];

const urgencyPoints = [
  { icon: Zap, title: "Le numérique est indispensable", desc: "Toutes les activités modernes — commerce, éducation, santé — passent désormais par le digital." },
  { icon: Users, title: "Le chômage des jeunes monte", desc: "Donner aux jeunes des compétences digitales, c'est leur ouvrir des portes d'emploi et d'autonomie." },
  { icon: Rocket, title: "Les opportunités explosent", desc: "Avec le bon savoir-faire, les réseaux sociaux et le web deviennent de vraies sources de revenus." },
  { icon: Sparkles, title: "L'Afrique doit accélérer", desc: "La transformation numérique du continent est une urgence stratégique. LYNS prend part à cette mission." },
];

function Index() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroBg} alt="" className="h-full w-full object-cover opacity-40" width={1920} height={1280} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </div>
        <div className="absolute inset-0 -z-10 grid-bg opacity-30" />
        <div className="absolute -top-32 -left-32 -z-10 h-96 w-96 rounded-full bg-primary/30 blur-3xl animate-float" />
        <div className="absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-accent/30 blur-3xl animate-float" />

        <div className="mx-auto max-w-7xl px-4 pt-24 pb-28 sm:px-6 sm:pt-32 sm:pb-36 lg:px-8 lg:pt-40 lg:pb-44">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-4xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary">
              <Sparkles className="h-3 w-3" /> Depuis {COMPANY.founded} • Burkina Faso
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="block">Innover.</span>
              <span className="block text-gradient">Connecter.</span>
              <span className="block">Performer.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-base text-muted-foreground sm:text-lg">
              LYNS est l'entreprise multiservices qui propulse jeunes, entrepreneurs et organisations
              dans la révolution numérique du Burkina Faso.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-gradient-primary border-0 glow text-base h-12 px-7">
                <a href={COMPANY.whatsappGroup} target="_blank" rel="noopener noreferrer">
                  Rejoignez-nous <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="glass text-base h-12 px-7 border-white/15">
                <Link to="/services">Découvrir nos services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <StatsCounter />
      </section>

      {/* PRESENTATION RAPIDE */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
              Qui sommes-nous
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Une entreprise <span className="text-gradient">multiservices</span> au service du numérique africain
            </h2>
            <p className="mt-6 text-muted-foreground">
              Depuis {COMPANY.founded}, LYNS travaille dans l'ombre pour apporter à la population burkinabè des
              solutions innovantes, performantes et accessibles. Notre mission : démocratiser la technologie,
              former les talents de demain et accompagner la transformation digitale des entreprises.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: Rocket, t: "Innovation" },
                { icon: HeartHandshake, t: "Accompagnement" },
                { icon: GraduationCap, t: "Formation" },
                { icon: Sparkles, t: "Excellence" },
              ].map((v) => (
                <div key={v.t} className="glass rounded-xl p-4 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary"><v.icon className="h-4 w-4 text-white" /></span>
                  <span className="font-medium">{v.t}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl glass-strong p-2 shadow-card">
              <div className="h-full w-full rounded-xl bg-gradient-primary grid-bg relative overflow-hidden">
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center">
                    <div className="font-display text-7xl font-bold text-white">2030</div>
                    <div className="mt-2 text-white/80 uppercase text-sm tracking-wider">L'horizon</div>
                    <div className="mt-6 max-w-xs mx-auto text-white/90 text-sm">
                      Former 15 000+ jeunes dans le domaine des TIC d'ici 2030.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-accent/40 blur-2xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* BRANCHES */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Nos branches"
          title={<>Trois pôles, une <span className="text-gradient">vision</span></>}
          subtitle="Tech, design, e-commerce : un écosystème complet pour propulser votre projet."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {branches.map((b, i) => (
            <motion.div
              key={b.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to="/services/$branch"
                params={{ branch: b.slug }}
                className="group block h-full glass rounded-2xl overflow-hidden shadow-card hover:glow transition-all hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={b.img} alt={b.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-primary glow">
                      <b.icon className="h-5 w-5 text-white" />
                    </span>
                    <h3 className="font-display text-xl font-bold">{b.name}</h3>
                  </div>
                  <p className="mt-3 text-sm font-medium text-primary">{b.tagline}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
                  <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:gap-2 transition-all">
                    Explorer <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* URGENCE */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pourquoi c'est urgent"
          title={<>Le numérique n'attend <span className="text-gradient">personne</span></>}
          subtitle="L'avenir des jeunes générations africaines se joue maintenant — et il se joue en ligne."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {urgencyPoints.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-2xl p-6 flex gap-4"
            >
              <span className="shrink-0 grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary glow">
                <p.icon className="h-5 w-5 text-white" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA PARTENAIRES */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl glass-strong p-10 sm:p-14 lg:p-20 text-center"
        >
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Rejoignez l'aventure <span className="text-gradient">LYNS</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              Partenaires, investisseurs, bénévoles, formateurs, passionnés du numérique :
              ensemble, donnons à la jeunesse burkinabè les outils pour devenir compétente, autonome
              et connectée au monde.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-gradient-primary border-0 glow h-12 px-7">
                <Link to="/partenariat">Devenir partenaire</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="glass h-12 px-7 border-white/15">
                <Link to="/contact">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
    </SiteLayout>
  );
}
