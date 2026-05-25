import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { GraduationCap, Award, Clock, Users, ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/constants";

export const Route = createFileRoute("/formations")({
  component: FormationsPage,
});

const formations = [
  { title: "TIC & bureautique", level: "Débutant", duration: "4 semaines", desc: "Maîtrise du PC, Windows, Word, Excel, PowerPoint, internet et email professionnel." },
  { title: "Design graphique", level: "Tous niveaux", duration: "8 semaines", desc: "Photoshop, Illustrator, Canva pro. Création de logos, flyers, visuels réseaux et identité de marque." },
  { title: "Développement web", level: "Intermédiaire", duration: "12 semaines", desc: "HTML, CSS, JavaScript, React. Construire et déployer des sites web professionnels." },
  { title: "Réseaux sociaux", level: "Débutant", duration: "3 semaines", desc: "Stratégie de contenu, création de visuels, croissance organique sur Facebook, Instagram, TikTok." },
  { title: "E-commerce", level: "Intermédiaire", duration: "6 semaines", desc: "Lancer et gérer une boutique en ligne rentable : produits, livraison, paiement, conversion." },
  { title: "Marketing digital", level: "Tous niveaux", duration: "6 semaines", desc: "SEO, publicité Facebook/Google, email marketing, analyse de performance et tunnels de vente." },
];

function FormationsPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-28 lg:px-8">
        <SectionHeading
          eyebrow="Formations"
          title={<>Apprenez. Pratiquez. <span className="text-gradient">Décrochez.</span></>}
          subtitle="Des programmes pensés pour rendre la jeunesse burkinabè compétente, autonome et employable dans le numérique."
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Award, t: "Certifications délivrées" },
            { icon: Users, t: "Petits groupes, suivi personnalisé" },
            { icon: GraduationCap, t: "Formateurs expérimentés" },
          ].map((v) => (
            <div key={v.t} className="glass rounded-2xl p-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-primary"><v.icon className="h-5 w-5 text-white" /></span>
              <span className="font-medium">{v.t}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {formations.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass rounded-2xl p-6 hover:glow transition-all flex flex-col"
            >
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-primary/15 text-primary px-2 py-0.5">{f.level}</span>
                <span className="text-muted-foreground inline-flex items-center gap-1"><Clock className="h-3 w-3" />{f.duration}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{f.desc}</p>
              <ul className="mt-4 space-y-1.5 text-xs">
                {["Théorie + pratique", "Projet réel", "Certificat LYNS"].map((p) => (
                  <li key={p} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" />{p}</li>
                ))}
              </ul>
              <Button asChild className="mt-5 bg-gradient-primary border-0 glow">
                <a href={`${COMPANY.whatsapp1}?text=${encodeURIComponent(`Bonjour LYNS, je souhaite m'inscrire à la formation "${f.title}".`)}`} target="_blank" rel="noopener noreferrer">
                  S'inscrire <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 sm:p-14 text-center">
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Une question sur nos formations ?</h2>
            <p className="mt-3 text-muted-foreground">Notre équipe vous oriente vers le bon parcours selon votre profil.</p>
            <Button asChild size="lg" className="mt-6 bg-gradient-primary border-0 glow h-12 px-7">
              <a href={`${COMPANY.whatsapp1}?text=${encodeURIComponent("Bonjour LYNS, j'aimerais des infos sur vos formations.")}`} target="_blank" rel="noopener noreferrer">
                Discuter sur WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
