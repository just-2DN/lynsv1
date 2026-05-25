import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Palette, ShoppingBag } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import techImg from "@/assets/service-tech.jpg";
import designImg from "@/assets/service-design.jpg";
import shopImg from "@/assets/service-shop.jpg";

export const Route = createFileRoute("/services/")({
  component: ServicesIndex,
});

const branches = [
  { slug: "lyns-tech", name: "LYNS TECH", tagline: "Technologie & développement", desc: "Sites web, applications mobiles, hébergement, sécurité informatique, installation réseau et maintenance.", icon: Code2, img: techImg },
  { slug: "lyns-design", name: "LYNS DESIGN", tagline: "Identité visuelle & branding", desc: "Conception graphique, logos, flyers, affiches, visuels réseaux sociaux et montage photo professionnel.", icon: Palette, img: designImg },
  { slug: "lyns-shop", name: "LYNS SHOP", tagline: "E-commerce & marketing digital", desc: "Boutique en ligne, marketing digital, publicité, stratégies réseaux et accompagnement des entrepreneurs.", icon: ShoppingBag, img: shopImg },
];

function ServicesIndex() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-28 lg:px-8">
        <SectionHeading
          eyebrow="Nos services"
          title={<>Trois branches, un écosystème <span className="text-gradient">complet</span></>}
          subtitle="Choisissez la branche qui correspond à votre besoin — ou combinez-les pour un projet 360°."
        />
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                <div className="p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-primary glow">
                      <b.icon className="h-5 w-5 text-white" />
                    </span>
                    <h3 className="font-display text-2xl font-bold">{b.name}</h3>
                  </div>
                  <p className="mt-3 text-sm font-medium text-primary">{b.tagline}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
                  <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:gap-2 transition-all">
                    Voir cette branche <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
