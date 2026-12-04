import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-or">Introuvable</p>
      <h1 className="mt-4 text-5xl">Cette page n&apos;existe pas</h1>
      <div className="hairline my-6 w-24" />
      <p className="max-w-sm leading-relaxed text-ivoire-dim">
        Le lien est peut-être incomplet, ou la demande a expiré ou été supprimée.
      </p>
      <ButtonLink href="/" variant="ghost" className="mt-10">
        Retour à l&apos;accueil
      </ButtonLink>
    </main>
  );
}
