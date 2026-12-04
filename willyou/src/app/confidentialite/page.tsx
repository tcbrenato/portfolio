import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Comment WillYou protège ta demande et tes données.",
};

const sections: { title: string; body: string[] }[] = [
  {
    title: "En bref",
    body: [
      "WillYou est gratuit, sans compte et sans publicité. Nous ne vendons ni ne partageons tes données.",
      "Une demande n'est lisible qu'avec son lien privé. Les réponses ne sont visibles qu'avec le lien secret de suivi.",
    ],
  },
  {
    title: "Ce que nous enregistrons",
    body: [
      "Le contenu de la demande : prénoms, message, question, choix de bague, de thème et de musique, photos et éventuel fichier audio.",
      "La réponse : OUI ou NON, et le message facultatif (texte, vocal ou vidéo).",
      "Des statistiques minimales : nombre d'ouvertures de l'enveloppe et date de la dernière visite.",
      "Pour limiter les abus, un identifiant technique dérivé de l'adresse IP, haché et non réversible, conservé au plus 24 heures.",
    ],
  },
  {
    title: "Ce que nous n'enregistrons pas",
    body: [
      "Aucun compte, aucun e-mail, aucun numéro de téléphone.",
      "Aucune position GPS : les métadonnées des photos sont retirées dans ton navigateur avant l'envoi.",
      "Aucun traceur publicitaire.",
    ],
  },
  {
    title: "Durée de conservation",
    body: [
      "Toutes les données et tous les fichiers d'une demande sont supprimés automatiquement 90 jours après sa création. La date exacte est affichée sur la page de suivi.",
      "Tu peux aussi supprimer définitivement ta demande à tout moment depuis ton lien de suivi.",
    ],
  },
  {
    title: "Sécurité",
    body: [
      "Les liens contiennent des jetons aléatoires impossibles à deviner. Le jeton de suivi n'est stocké que sous forme chiffrée par hachage.",
      "Les fichiers sont stockés dans un espace privé et ne sont servis que par des liens temporaires de quelques minutes.",
      "Les pages privées ne sont jamais indexées par les moteurs de recherche.",
    ],
  },
  {
    title: "Hébergement",
    body: [
      "Le site est hébergé par Vercel. Les données et fichiers sont stockés chez Supabase.",
    ],
  },
  {
    title: "Signaler un abus",
    body: [
      "Si tu as reçu une demande qui te met mal à l'aise, utilise le bouton « Signaler cette demande » présent sur la page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <main className="flex-1 py-14">
        <Container>
          <Link href="/" className="text-sm text-or underline-offset-4 hover:underline">
            ← Accueil
          </Link>
          <h1 className="mt-6 text-5xl">Confidentialité</h1>
          <div className="hairline my-6 w-24" />
          <div className="flex flex-col gap-10">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 className="text-3xl text-or-clair">{s.title}</h2>
                <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 leading-relaxed text-ivoire-dim marker:text-or">
                  {s.body.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
