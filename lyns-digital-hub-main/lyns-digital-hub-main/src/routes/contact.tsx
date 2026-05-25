import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Mail, Phone, MapPin, MessageCircle, ArrowRight, Facebook, Instagram, Linkedin } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { COMPANY } from "@/lib/constants";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  subject: z.string().trim().min(2, "Sujet trop court").max(150),
  message: z.string().trim().min(10, "Message trop court").max(1000),
});
type Values = z.infer<typeof schema>;

function ContactPage() {
  const [s, setS] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = (v: Values) => {
    setS(true);
    const body = `Nom : ${v.name}\nEmail : ${v.email}\n\n${v.message}`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Votre client mail est ouvert avec le message prêt.");
    reset();
    setS(false);
  };

  return (
    <SiteLayout>
      <Toaster richColors position="top-center" />
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-28 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={<>Parlons de votre <span className="text-gradient">projet</span></>}
          subtitle="Une question, un devis, une idée ? Notre équipe vous répond rapidement."
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* INFOS */}
          <div className="lg:col-span-2 space-y-4">
            <a href={COMPANY.whatsapp1} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 flex items-start gap-4 hover:glow transition">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary"><MessageCircle className="h-5 w-5 text-white" /></span>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</div>
                <div className="font-display text-lg font-semibold">+226 {COMPANY.phone1}</div>
              </div>
            </a>
            <a href={COMPANY.whatsapp2} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 flex items-start gap-4 hover:glow transition">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary"><Phone className="h-5 w-5 text-white" /></span>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Téléphone</div>
                <div className="font-display text-lg font-semibold">+226 {COMPANY.phone2}</div>
              </div>
            </a>
            <a href={`mailto:${COMPANY.email}`} className="glass rounded-2xl p-5 flex items-start gap-4 hover:glow transition">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary"><Mail className="h-5 w-5 text-white" /></span>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                <div className="font-display text-lg font-semibold break-all">{COMPANY.email}</div>
              </div>
            </a>
            <div className="glass rounded-2xl p-5 flex items-start gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary"><MapPin className="h-5 w-5 text-white" /></span>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Localisation</div>
                <div className="font-display text-lg font-semibold">{COMPANY.location}</div>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <a href="#" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full glass hover:bg-primary/20 transition"><Facebook className="h-4 w-4" /></a>
              <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full glass hover:bg-primary/20 transition"><Instagram className="h-4 w-4" /></a>
              <a href="#" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full glass hover:bg-primary/20 transition"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-3 glass-strong rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="c-name">Nom complet</Label>
                <Input id="c-name" {...register("name")} className="mt-1.5 bg-background/40" />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div>
                <Label htmlFor="c-email">Email</Label>
                <Input id="c-email" type="email" {...register("email")} className="mt-1.5 bg-background/40" />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
              </div>
            </div>
            <div>
              <Label htmlFor="c-subject">Sujet</Label>
              <Input id="c-subject" {...register("subject")} className="mt-1.5 bg-background/40" />
              {errors.subject && <p className="mt-1 text-xs text-destructive">{errors.subject.message}</p>}
            </div>
            <div>
              <Label htmlFor="c-message">Message</Label>
              <Textarea id="c-message" rows={6} {...register("message")} className="mt-1.5 bg-background/40" />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
            </div>
            <Button type="submit" disabled={s} size="lg" className="w-full bg-gradient-primary border-0 glow h-12">
              Envoyer le message <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </form>
        </div>
      </section>

      {/* CARTE */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="glass-strong rounded-2xl overflow-hidden">
          <iframe
            title="LYNS — Ouagadougou"
            src="https://www.google.com/maps?q=Ouagadougou,Burkina+Faso&output=embed"
            className="w-full h-[380px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </SiteLayout>
  );
}
