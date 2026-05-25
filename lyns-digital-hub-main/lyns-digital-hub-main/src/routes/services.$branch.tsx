import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  ArrowRight, Check, MessageCircle, Mail,
  Code2, Smartphone, Wifi, Server, Shield, Wrench, Radio,
  Palette, Image as ImageIcon, Layout, Type, Megaphone, Camera,
  ShoppingBag, TrendingUp, Globe, BarChart3, Sparkles, Users,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { COMPANY } from "@/lib/constants";
import techImg from "@/assets/service-tech.jpg";
import designImg from "@/assets/service-design.jpg";
import shopImg from "@/assets/service-shop.jpg";

const BRANCHES = ["lyns-tech", "lyns-design", "lyns-shop"] as const;
type Slug = (typeof BRANCHES)[number];

export const Route = createFileRoute("/services/$branch")({
  beforeLoad: ({ params }) => {
    if (!BRANCHES.includes(params.branch as Slug)) throw notFound();
  },
  component: BranchPage,
});

const data: Record<Slug, {
  name: string;
  tagline: string;
  desc: string;
  img: string;
  services: { icon: any; title: string; desc: string }[];
  advantages: string[];
  testimonials: { name: string; role: string; quote: string }[];
}> = {
  "lyns-tech": {
    name: "LYNS TECH",
    tagline: "Solutions technologiques modernes & innovantes",
    desc: "De l'application mobile à l'infrastructure réseau : LYNS TECH conçoit, développe et maintient les outils numériques dont votre activité a besoin pour grandir.",
    img: techImg,
    services: [
      { icon: Globe, title: "Sites web sur mesure", desc: "Vitrines, e-commerce, plateformes métier — rapides, responsive et optimisés SEO." },
      { icon: Smartphone, title: "Applications mobiles", desc: "Apps iOS et Android performantes, pensées pour l'expérience utilisateur." },
      { icon: Wifi, title: "Installation réseau WiFi", desc: "Déploiement et configuration WiFi pour entreprises, hôtels et établissements." },
      { icon: Server, title: "Hébergement web", desc: "Hébergement rapide, sécurisé et géré pour vos sites et applications." },
      { icon: Shield, title: "Sécurité informatique", desc: "Audit, protection des données, sauvegardes et bonnes pratiques cyber." },
      { icon: Wrench, title: "Maintenance & support", desc: "Surveillance proactive et interventions rapides pour garder vos systèmes en ligne." },
      { icon: Radio, title: "Chaînes de streaming", desc: "Mise en place de chaînes de streaming professionnelles." },
      { icon: Code2, title: "Solutions TIC sur mesure", desc: "Automatisations, intégrations et outils internes adaptés à votre métier." },
    ],
    advantages: ["Code propre & évolutif", "Délais maîtrisés", "Support après livraison", "Technologies modernes"],
    testimonials: [
      { name: "Aïcha O.", role: "Cliente — site vitrine", quote: "Mon site a doublé mes appels en un mois. L'équipe est ultra réactive." },
      { name: "Karim S.", role: "Restaurant — réseau WiFi", quote: "Installation propre, configuration parfaite. Mes clients sont contents." },
    ],
  },
  "lyns-design": {
    name: "LYNS DESIGN",
    tagline: "Une image qui marque, un branding qui vend",
    desc: "Logo, identité visuelle, supports print et digitaux : LYNS DESIGN donne à votre marque le visage qu'elle mérite — moderne, pro et impactant.",
    img: designImg,
    services: [
      { icon: Sparkles, title: "Création de logos", desc: "Logos uniques, mémorables et déclinables sur tous vos supports." },
      { icon: Palette, title: "Identité visuelle complète", desc: "Charte graphique : couleurs, typo, règles d'usage et templates." },
      { icon: Megaphone, title: "Affiches publicitaires", desc: "Affiches grand format pour évènements, promotions et campagnes." },
      { icon: ImageIcon, title: "Flyers & cartes de visite", desc: "Supports imprimés haut de gamme prêts à imprimer." },
      { icon: Layout, title: "Visuels réseaux sociaux", desc: "Posts, stories et bannières optimisés pour chaque plateforme." },
      { icon: Camera, title: "Montage photo & retouche", desc: "Retouche pro, détourage, compositing pour campagnes marketing." },
      { icon: Type, title: "Branding entreprise", desc: "Construction de marque de A à Z, du naming au déploiement." },
      { icon: Globe, title: "Visuels marketing", desc: "Mockups, présentations, supports commerciaux clé en main." },
    ],
    advantages: ["Style unique & moderne", "Livrables multi-formats", "Révisions illimitées", "Brief stratégique inclus"],
    testimonials: [
      { name: "Fatou D.", role: "Boutique de mode", quote: "Un logo et une charte qui me ressemblent enfin. Mes clientes adorent." },
      { name: "Ibrahim T.", role: "Évènementiel", quote: "Toutes mes affiches passent par LYNS DESIGN — qualité au rendez-vous." },
    ],
  },
  "lyns-shop": {
    name: "LYNS SHOP",
    tagline: "E-commerce, marketing digital & croissance",
    desc: "Vendre en ligne, faire grandir une marque sur les réseaux sociaux, lancer une publicité performante : LYNS SHOP accompagne les jeunes entrepreneurs et les commerces vers le digital.",
    img: shopImg,
    services: [
      { icon: ShoppingBag, title: "Boutiques en ligne", desc: "Catalogues, paiement, livraison : votre boutique opérationnelle en quelques jours." },
      { icon: TrendingUp, title: "Marketing digital", desc: "Stratégie d'acquisition complète, du contenu à la conversion." },
      { icon: Megaphone, title: "Publicité en ligne", desc: "Campagnes Facebook, Instagram, TikTok qui rapportent du chiffre." },
      { icon: Users, title: "Stratégies réseaux sociaux", desc: "Calendrier éditorial, création de contenu, community management." },
      { icon: BarChart3, title: "Analyse de performance", desc: "Tableaux de bord, KPI, recommandations actionnables." },
      { icon: Sparkles, title: "Lancement de produits", desc: "Storytelling, visuels, teasing : un lancement qui fait du bruit." },
      { icon: Globe, title: "Vente de services en ligne", desc: "Prise de rdv, formations, services : on digitalise votre offre." },
      { icon: Palette, title: "Visuels e-commerce", desc: "Photos produits et bannières qui font cliquer et acheter." },
    ],
    advantages: ["Approche ROI", "Création de contenu incluse", "Reporting transparent", "Formation à l'autonomie"],
    testimonials: [
      { name: "Mariam B.", role: "Entrepreneure cosmétique", quote: "LYNS SHOP a structuré toute ma vente en ligne. Mes ventes ont triplé." },
      { name: "Yacouba K.", role: "Restaurant", quote: "Les campagnes pub me ramènent du monde tous les week-ends." },
    ],
  },
};

const formSchema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  phone: z.string().trim().min(6, "Téléphone invalide").max(30),
  message: z.string().trim().min(10, "Message trop court").max(1000),
});
type FormValues = z.infer<typeof formSchema>;

function BranchPage() {
  const { branch } = Route.useParams();
  const d = data[branch as Slug];

  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (values: FormValues) => {
    setSubmitting(true);
    const body = `Bonjour LYNS,\n\nDemande pour ${d.name}\n\nNom : ${values.name}\nEmail : ${values.email}\nTéléphone : ${values.phone}\n\n${values.message}`;
    const wa = `${COMPANY.whatsapp1}?text=${encodeURIComponent(body)}`;
    window.open(wa, "_blank", "noopener,noreferrer");
    toast.success("Votre demande est prête à être envoyée sur WhatsApp.");
    reset();
    setSubmitting(false);
  };

  return (
    <SiteLayout>
      <Toaster richColors position="top-center" />
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={d.img} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
        <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 sm:pt-32 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <Link to="/services" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
              ← Toutes les branches
            </Link>
            <h1 className="mt-4 font-display text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
              <span className="text-gradient">{d.name}</span>
            </h1>
            <p className="mt-4 text-lg text-primary font-medium">{d.tagline}</p>
            <p className="mt-4 text-muted-foreground max-w-2xl">{d.desc}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="bg-gradient-primary border-0 glow h-11 px-6">
                <a href={`${COMPANY.whatsapp1}?text=${encodeURIComponent(`Bonjour LYNS, je suis intéressé(e) par ${d.name}.`)}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 mr-1" /> Demander un devis
                </a>
              </Button>
              <Button asChild variant="outline" className="glass h-11 px-6 border-white/15">
                <a href={`mailto:${COMPANY.email}`}><Mail className="h-4 w-4 mr-1" /> Écrire un email</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Ce que nous faisons</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass rounded-2xl p-5 hover:glow transition-all"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-primary">
                <s.icon className="h-5 w-5 text-white" />
              </span>
              <h3 className="mt-4 font-display font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="glass-strong rounded-3xl p-8 sm:p-12">
          <h2 className="font-display text-3xl font-bold">Pourquoi nous choisir</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.advantages.map((a) => (
              <div key={a} className="flex items-start gap-2">
                <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="font-medium">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Ils en parlent</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {d.testimonials.map((t) => (
            <div key={t.name} className="glass rounded-2xl p-6">
              <p className="text-lg italic">"{t.quote}"</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary font-bold text-white">{t.name[0]}</span>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FORMULAIRE */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold sm:text-4xl text-center">Demande de devis</h2>
        <p className="mt-3 text-center text-muted-foreground">Parlez-nous de votre projet — nous revenons vers vous rapidement.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-10 glass-strong rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Nom complet</Label>
              <Input id="name" {...register("name")} className="mt-1.5 bg-background/40" placeholder="Votre nom" />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
            </div>
            <div>
              <Label htmlFor="phone">Téléphone</Label>
              <Input id="phone" {...register("phone")} className="mt-1.5 bg-background/40" placeholder="+226 ..." />
              {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register("email")} className="mt-1.5 bg-background/40" placeholder="vous@email.com" />
            {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
          </div>
          <div>
            <Label htmlFor="message">Décrivez votre projet</Label>
            <Textarea id="message" rows={5} {...register("message")} className="mt-1.5 bg-background/40" placeholder="Quel est votre besoin ? Vos objectifs ? Votre échéance ?" />
            {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
          </div>
          <Button type="submit" disabled={submitting} size="lg" className="w-full bg-gradient-primary border-0 glow h-12">
            Envoyer ma demande <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </form>
      </section>
    </SiteLayout>
  );
}
