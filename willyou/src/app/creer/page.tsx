import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Créer ma demande",
  robots: { index: false, follow: false },
};

/** Page d'attente : le formulaire en 5 étapes arrive en phase 2. */
export default function CreatePage() {
  return (
    <main className="flex flex-1 items-center py-16">
      <Container>
        <Card className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-or">Bientôt</p>
          <h1 className="mt-3 text-4xl">Créer ma demande</h1>
          <div className="hairline mx-auto my-5 w-20" />
          <p className="leading-relaxed text-ivoire-dim">
            Le formulaire en cinq étapes est en préparation.
          </p>
          <ButtonLink href="/" variant="ghost" className="mt-8">
            Retour à l&apos;accueil
          </ButtonLink>
        </Card>
      </Container>
    </main>
  );
}
