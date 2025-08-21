"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Briefcase,
  GraduationCap,
  Code,
  Shield,
  Wrench,
  BarChart3,
  Globe2,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// === Small helpers ===
const Section = ({ id, title, subtitle, children }: any) => (
  <section id={id} className="scroll-mt-24 py-12 sm:py-16">
    <div className="max-w-6xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8 sm:mb-10"
      >
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h2>
        {subtitle && <p className="text-muted-foreground mt-2 max-w-3xl">{subtitle}</p>}
      </motion.div>
      {children}
    </div>
  </section>
);

const Chip = ({ children }: any) => (
  <Badge className="px-3 py-1 text-sm rounded-full">{children}</Badge>
);

export default function PortfolioAbdelfattahSadif() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#f8fafc] to-white text-zinc-900">
      {/* Background */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 [mask-image:radial-gradient(60%_50%_at_50%_20%,black,transparent)]"
      >
        <div className="absolute -top-32 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-300/30 via-fuchsia-300/30 to-sky-300/30 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 border-b">
        <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#hero" className="font-semibold tracking-tight text-lg">
            Abdelfattah <span className="text-indigo-600">Sadif</span>
          </a>
          <div className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#apropos" className="hover:text-indigo-600 transition-colors">À propos</a>
            <a href="#experience" className="hover:text-indigo-600 transition-colors">Expérience</a>
            <a href="#competences" className="hover:text-indigo-600 transition-colors">Compétences</a>
            <a href="#formations" className="hover:text-indigo-600 transition-colors">Formations</a>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <a href="/SADIF_ABDELFATTAH_CV.pdf" download>
                <Download className="mr-2 h-4 w-4" /> Télécharger le CV
              </a>
            </Button>
            <Button asChild variant="outline" className="sm:hidden">
              <a href="#contact">Contact</a>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="hero" className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-xs font-medium mb-4">
              <CheckCircle2 className="h-4 w-4" /> Disponible – prêt à rejoindre une équipe
            </div>
            <h1 className="text-3xl sm:text-5xl font-semibold leading-tight tracking-tight">
              Ingénieur industriel
              <span className="block text-indigo-600">Systèmes numériques pour l'industrie</span>
            </h1>
            <p className="mt-4 text-muted-foreground max-w-xl">
              Passionné par l'optimisation des procédés, le QHSE et la transformation digitale.
              J'aime transformer les problèmes terrain en solutions concrètes, mesurables et durables.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Chip><Globe2 className="h-4 w-4 mr-1" />Français (C1) • Arabe (N) • Anglais (B2)</Chip>
              <Chip><MapPin className="h-4 w-4 mr-1" />Casablanca / Bouskoura</Chip>
              <Chip><Briefcase className="h-4 w-4 mr-1" />QHSE • Lean • Data</Chip>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a href="/SADIF_ABDELFATTAH_CV.pdf" download>
                  <Download className="mr-2 h-4 w-4" /> Télécharger le CV
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="#contact"><Mail className="mr-2 h-4 w-4" /> Me contacter</a>
              </Button>
            </div>
          </motion.div>

          {/* Contact / Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="shadow-xl border border-zinc-200/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 grid place-items-center text-white font-bold">
                    AS
                  </div>
                  Abdelfattah Sadif
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-indigo-600" />
                    <a className="hover:underline" href="mailto:sadifabdelfattah@gmail.com">sadifabdelfattah@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-indigo-600" />
                    <a className="hover:underline" href="tel:+212630502853">+212 6 30 50 28 53</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-indigo-600" /> Casablanca / Bouskoura
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl border p-3">
                    <div className="text-xl font-semibold">QHSE</div>
                    <div className="text-xs text-muted-foreground">Systèmes & Audits</div>
                  </div>
                  <div className="rounded-xl border p-3">
                    <div className="text-xl font-semibold">Lean</div>
                    <div className="text-xs text-muted-foreground">Méthodes & KPI</div>
                  </div>
                  <div className="rounded-xl border p-3">
                    <div className="text-xl font-semibold">Data</div>
                    <div className="text-xs text-muted-foreground">Excel • Python • SQL</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* À propos */}
      <Section
        id="apropos"
        title="À propos"
        subtitle="Ingénieur en Systèmes Numériques pour l'Industrie, avec une expérience de terrain en déploiement fibre optique, qualité/sécurité, maintenance et amélioration continue."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardContent className="pt-6 leading-relaxed text-sm sm:text-base text-zinc-700">
              <p>
                Mon objectif est d'aider les entreprises à <span className="font-medium">sécuriser leurs opérations</span>,
                <span className="font-medium"> fiabiliser la qualité</span> et <span className="font-medium">gagner en performance</span> en m'appuyant
                sur les méthodologies <span className="font-medium">Lean</span>, des <span className="font-medium">outils de data</span> (Excel, Python, SQL) et une forte culture
                <span className="font-medium"> QHSE</span>.
              </p>
              <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                <li className="flex items-start gap-2"><CheckCircle2 className="h-5 w-5 mt-0.5 text-indigo-600"/> Gestion de production & coordination technique</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="h-5 w-5 mt-0.5 text-indigo-600"/> Systèmes QHSE, audits et actions correctives</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="h-5 w-5 mt-0.5 text-indigo-600"/> Méthodes Lean, KPI et amélioration continue</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="h-5 w-5 mt-0.5 text-indigo-600"/> Encadrement terrain, formation & sécurité</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Langues</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-wrap gap-2">
                <Chip>Français – courant</Chip>
                <Chip>Arabe – maternelle</Chip>
                <Chip>Anglais – B2 (Linguaskill)</Chip>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Expériences */}
      <Section
        id="experience"
        title="Expérience professionnelle"
        subtitle="Des missions couvrant déploiement fibre, qualité, sécurité, data et maintenance."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Briefcase className="h-5 w-5 text-indigo-600" /> Atlantic Fiber Consulting — France
                </CardTitle>
                <p className="text-xs text-muted-foreground">Apprenti Ingénieur / Responsable Qualité & Sécurité — 2020–2023</p>
              </CardHeader>
              <CardContent className="pt-2 text-sm leading-relaxed">
                <ul className="space-y-2">
                  <li className="flex gap-2"><Shield className="h-4 w-4 mt-1 text-indigo-600"/> Mise en place des processus d'assurance qualité & audits internes.</li>
                  <li className="flex gap-2"><Wrench className="h-4 w-4 mt-1 text-indigo-600"/> Supervision technique FTTH/FTTB/FTTO : planification, tirage, raccordement, recettes.</li>
                  <li className="flex gap-2"><BarChart3 className="h-4 w-4 mt-1 text-indigo-600"/> Suivi KPI et plans d'actions correctives.</li>
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 mt-1 text-indigo-600"/> Formation & sensibilisation HSE des équipes terrain.</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Briefcase className="h-5 w-5 text-indigo-600" /> Montupet LINAMAR — France
                </CardTitle>
                <p className="text-xs text-muted-foreground">Stagiaire R&D — Mai 2018 – Juil. 2018</p>
              </CardHeader>
              <CardContent className="pt-2 text-sm leading-relaxed">
                <ul className="space-y-2">
                  <li className="flex gap-2"><Wrench className="h-4 w-4 mt-1 text-indigo-600"/> Analyse & optimisation du débourrage de sable inorganique (moulage alu – culasses moteur).</li>
                  <li className="flex gap-2"><BarChart3 className="h-4 w-4 mt-1 text-indigo-600"/> Recommandations pour fiabiliser le nettoyage post-coulée.</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Briefcase className="h-5 w-5 text-indigo-600" /> CIMAT — Beni Mellal
                </CardTitle>
                <p className="text-xs text-muted-foreground">Stagiaire Maintenance & Supervision — Mai 2017 – Juil. 2017</p>
              </CardHeader>
              <CardContent className="pt-2 text-sm leading-relaxed">
                <ul className="space-y-2">
                  <li className="flex gap-2"><Code className="h-4 w-4 mt-1 text-indigo-600"/> Supervision LAN via PRTG : suivi temps réel, détection d'anomalies, reporting.</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </Section>

      {/* Compétences */}
      <Section
        id="competences"
        title="Compétences clés"
        subtitle="Un mix opérationnel : production, qualité, sécurité, data & digital."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Management & Méthodes</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 flex flex-wrap gap-2">
              <Chip>Gestion de production</Chip>
              <Chip>Planification</Chip>
              <Chip>Lean • 5S • Kaizen</Chip>
              <Chip>KPI & tableaux de bord</Chip>
              <Chip>Résolution de problèmes (8D, 5 Why, RCA)</Chip>
              <Chip>Organisation & priorisation</Chip>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>QHSE</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 flex flex-wrap gap-2">
              <Chip>Assurance qualité</Chip>
              <Chip>Audits internes</Chip>
              <Chip>HSE terrain</Chip>
              <Chip>Procédures & conformité</Chip>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Data & Outils</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 flex flex-wrap gap-2">
              <Chip>Excel avancé</Chip>
              <Chip>Python</Chip>
              <Chip>SQL</Chip>
              <Chip>PowerPoint / Reporting</Chip>
              <Chip>PRTG (supervision réseau)</Chip>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Programmation</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 flex flex-wrap gap-2">
              <Chip>C / C++ (embarqué)</Chip>
              <Chip>Automatisation (scripts)</Chip>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Formations */}
      <Section id="formations" title="Formations" subtitle="Parcours d'ingénierie et filière technique.">
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <GraduationCap className="h-5 w-5 text-indigo-600" /> ISTY — Mantes-la-Ville, France
              </CardTitle>
              <p className="text-xs text-muted-foreground">Cycle Ingénieur Systèmes Numériques pour l'Industrie — 2020–2023</p>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <GraduationCap className="h-5 w-5 text-indigo-600" /> Lycée Marie Curie — Nogent-sur-Oise
              </CardTitle>
              <p className="text-xs text-muted-foreground">CPGE ATS — 2018–2020</p>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <GraduationCap className="h-5 w-5 text-indigo-600" /> Lycée Tech. Med V — Beni Mellal
              </CardTitle>
              <p className="text-xs text-muted-foreground">BTS Systèmes & Réseaux Informatiques — 2015–2017</p>
            </CardHeader>
          </Card>
        </div>
      </Section>

      {/* Valeur */}
      <Section
        id="valeur"
        title="Ce que j'apporte"
        subtitle="Des résultats concrets, mesurés par des indicateurs clairs."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-indigo-100">
            <CardHeader>
              <CardTitle className="text-base">Fiabilité & Sécurité</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-zinc-700">
              Mise sous contrôle des processus (qualité & HSE), standardisation et audits pour réduire les écarts.
            </CardContent>
          </Card>
          <Card className="border-indigo-100">
            <CardHeader>
              <CardTitle className="text-base">Performance opérationnelle</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-zinc-700">
              Optimisation des flux, réduction des gaspillages et pilotage par les KPI pour améliorer l'OEE et le lead time.
            </CardContent>
          </Card>
          <Card className="border-indigo-100">
            <CardHeader>
              <CardTitle className="text-base">Culture data</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-zinc-700">
              Tableaux de bord, analyses (Excel/Python/SQL) et automatisation des tâches répétitives.
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact" subtitle="Discutons de vos besoins et de vos objectifs.">
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          <Card className="md:col-span-2">
            <CardContent className="pt-6">
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <a
                  href="mailto:sadifabdelfattah@gmail.com?subject=Contact%20depuis%20le%20portfolio"
                  className="group rounded-xl border p-4 hover:border-indigo-300 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-indigo-600" />
                    <div>
                      <div className="font-medium">Email</div>
                      <div className="text-muted-foreground">sadifabdelfattah@gmail.com</div>
                    </div>
                    <ExternalLink className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
                <a href="tel:+212630502853" className="group rounded-xl border p-4 hover:border-indigo-300 transition-colors">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-indigo-600" />
                    <div>
                      <div className="font-medium">Téléphone</div>
                      <div className="text-muted-foreground">+212 6 30 50 28 53</div>
                    </div>
                    <ExternalLink className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Pour un formulaire de contact relié à votre email, ajoutez un service tiers (Formspree, Formsubmit) ou un backend léger.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>CV & Documents</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-3 text-sm">
              <a
                className="block rounded-xl border p-3 hover:border-indigo-300 transition-colors"
                href="/SADIF_ABDELFATTAH_CV.pdf"
                download
              >
                <div className="flex items-center gap-3">
                  <Download className="h-5 w-5 text-indigo-600" />
                  <div>
                    <div className="font-medium">Télécharger le CV (PDF)</div>
                    <div className="text-muted-foreground text-xs">Nom du fichier : SADIF_ABDELFATTAH_CV.pdf</div>
                  </div>
                </div>
              </a>
              <p className="text-xs text-muted-foreground">
                Placez votre fichier <span className="font-medium">SADIF_ABDELFATTAH_CV.pdf</span> à la racine du site (dossier public) pour que le bouton fonctionne.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <footer className="border-t py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div>
            © {new Date().getFullYear()} Abdelfattah Sadif — Portfolio
          </div>
          <div className="flex items-center gap-4">
            <a className="hover:text-indigo-600" href="#apropos">À propos</a>
            <a className="hover:text-indigo-600" href="#experience">Expérience</a>
            <a className="hover:text-indigo-600" href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
