import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Heart, Handshake, ArrowRight, MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { COMPANY } from "@/lib/constants";

export const Route = createFileRoute("/partenariat")({
  component: PartenariatPage,
});

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  org: z.string().trim().max(150).optional(),
  email: z.string().trim().email("Email invalide").max(255),
  phone: z.string().trim().min(6).max(30),
  message: z.string().trim().min(10, "Message trop court").max(1000),
});
type Values = z.infer<typeof schema>;

function FormBlock({ kind }: { kind: "partenaire" | "benevole" }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) });
  const [s, setS] = useState(false);
  const onSubmit = (v: Values) => {
    setS(true);
    const body = `Bonjour LYNS,\n\nJe souhaite m'engager comme ${kind}.\n\nNom : ${v.name}\nOrganisation : ${v.org ?? "—"}\nEmail : ${v.email}\nTéléphone : ${v.phone}\n\n${v.message}`;
    window.open(`${COMPANY.whatsapp1}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    toast.success("Votre message est prêt à être envoyé sur WhatsApp.");
    reset();
    setS(false);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${kind}-name`}>Nom complet</Label>
          <Input id={`${kind}-name`} {...register("name")} className="mt-1.5 bg-background/40" />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor={`${kind}-org`}>{kind === "partenaire" ? "Organisation" : "Compétence / disponibilité"}</Label>
          <Input id={`${kind}-org`} {...register("org")} className="mt-1.5 bg-background/40" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${kind}-email`}>Email</Label>
          <Input id={`${kind}-email`} type="email" {...register("email")} className="mt-1.5 bg-background/40" />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor={`${kind}-phone`}>Téléphone</Label>
          <Input id={`${kind}-phone`} {...register("phone")} className="mt-1.5 bg-background/40" />
          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor={`${kind}-msg`}>Votre message</Label>
        <Textarea id={`${kind}-msg`} rows={5} {...register("message")} className="mt-1.5 bg-background/40" placeholder={kind === "partenaire" ? "Décrivez votre intérêt, vos attentes, vos ressources..." : "Parlez-nous de vous, de vos motivations et de vos compétences..."} />
        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
      </div>
      <Button type="submit" disabled={s} size="lg" className="w-full bg-gradient-primary border-0 glow h-12">
        Envoyer <ArrowRight className="ml-1 h-4 w-4" />
      </Button>
    </form>
  );
}

function PartenariatPage() {
  return (
    <SiteLayout>
      <Toaster richColors position="top-center" />
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-28 lg:px-8">
        <SectionHeading
          eyebrow="Partenariat & bénévolat"
          title={<>Construisons <span className="text-gradient">ensemble</span> l'avenir numérique</>}
          subtitle="LYNS porte une mission collective. Partenaires, investisseurs, formateurs, bénévoles : votre engagement change la trajectoire d'une génération."
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { t: "Partenaires & investisseurs", d: "Soutenez nos programmes, multipliez notre impact, devenez acteur d'une transformation durable.", icon: Handshake },
            { t: "Formateurs & experts", d: "Partagez votre savoir-faire, formez la prochaine génération de talents tech africains.", icon: Heart },
            { t: "Bénévoles & passionnés", d: "Donnez du temps, des idées, de l'énergie — chaque contribution compte.", icon: Heart },
          ].map((c) => (
            <div key={c.t} className="glass rounded-2xl p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary glow"><c.icon className="h-5 w-5 text-white" /></span>
              <h3 className="mt-4 font-display text-lg font-bold">{c.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Tabs defaultValue="partenaire" className="w-full">
          <TabsList className="w-full grid grid-cols-2 bg-card/60 h-11">
            <TabsTrigger value="partenaire">Devenir partenaire</TabsTrigger>
            <TabsTrigger value="benevole">Devenir bénévole</TabsTrigger>
          </TabsList>
          <TabsContent value="partenaire" className="mt-6 glass-strong rounded-2xl p-6 sm:p-8">
            <FormBlock kind="partenaire" />
          </TabsContent>
          <TabsContent value="benevole" className="mt-6 glass-strong rounded-2xl p-6 sm:p-8">
            <FormBlock kind="benevole" />
          </TabsContent>
        </Tabs>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="outline" className="glass border-white/15">
            <a href={COMPANY.whatsapp1} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4 mr-1" /> WhatsApp {COMPANY.phone1}</a>
          </Button>
          <Button asChild variant="outline" className="glass border-white/15">
            <a href={COMPANY.whatsapp2} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4 mr-1" /> WhatsApp {COMPANY.phone2}</a>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
