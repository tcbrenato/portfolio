const promises = [
  { title: "Entièrement gratuit", text: "Pas de premium, pas de paiement, pas de publicité." },
  { title: "Aucun compte", text: "Deux liens suffisent : un à envoyer, un pour suivre." },
  { title: "Privé", text: "Rien n'est lisible sans le bon lien. Pages jamais indexées." },
  { title: "Éphémère", text: "Tout est supprimé automatiquement après 90 jours." },
];

export function Promises() {
  return (
    <section aria-label="Nos engagements" className="mx-auto w-full max-w-xl px-5 pb-16">
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {promises.map((p) => (
          <li key={p.title} className="rounded-2xl border border-or/15 bg-noir-soft/60 p-5">
            <p className="font-serif text-xl text-or-clair">{p.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-ivoire-dim">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
