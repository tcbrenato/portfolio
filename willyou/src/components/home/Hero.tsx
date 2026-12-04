"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { HeroRing } from "./HeroRing";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="grain relative isolate flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-20 text-center">
      {/* Lumières de fond */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgb(139_15_36/0.55),transparent_60%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-noir to-transparent" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.6, ease }}
      >
        <HeroRing className="h-36 w-36 drop-shadow-[0_0_30px_rgb(201_164_92/0.35)]" />
      </motion.div>

      <motion.p
        className="mt-8 text-xs uppercase tracking-[0.35em] text-or"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease }}
      >
        Demande en mariage
      </motion.p>

      <motion.h1
        className="mt-4 text-6xl leading-none sm:text-7xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.7, ease }}
      >
        <span className="text-gold">WillYou</span>
      </motion.h1>

      <motion.p
        className="mt-6 max-w-sm font-serif text-2xl italic leading-snug text-ivoire"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 1, ease }}
      >
        Le plus beau « oui » commence par une surprise.
      </motion.p>

      <motion.p
        className="mt-4 max-w-sm text-base leading-relaxed text-ivoire-dim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.2, ease }}
      >
        Crée une demande inoubliable pour la personne que tu aimes, envoie-lui un lien privé et
        découvre sa réponse.
      </motion.p>

      <motion.div
        className="mt-10 flex w-full max-w-xs flex-col items-stretch gap-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.5, ease }}
      >
        <ButtonLink href="/creer" size="lg" shine>
          Créer ma demande
        </ButtonLink>
        <p className="text-sm text-ivoire-dim/70">Moins de 3 minutes · Gratuit · Sans compte</p>
      </motion.div>
    </section>
  );
}
