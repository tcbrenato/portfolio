const steps = [
  {
    n: "I",
    title: "Tu racontes votre histoire",
    text: "Prénoms, bague, message d'amour, photos et musique : cinq étapes simples.",
  },
  {
    n: "II",
    title: "Tu envoies un lien privé",
    text: "Par WhatsApp, SMS ou e-mail. L'aperçu du lien ne dévoile rien de la surprise.",
  },
  {
    n: "III",
    title: "Tu découvres sa réponse",
    text: "Un lien secret de suivi te montre quand la surprise est ouverte, puis la réponse.",
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="comment" className="mx-auto w-full max-w-xl px-5 py-16">
      <h2 id="comment" className="text-center text-4xl text-ivoire">
        Comment ça marche
      </h2>
      <div className="hairline mx-auto mt-6 w-24" />
      <ol className="mt-10 flex flex-col gap-8">
        {steps.map((s) => (
          <li key={s.n} className="flex gap-5">
            <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-or/40 font-serif text-lg text-or">
              {s.n}
            </span>
            <div>
              <h3 className="text-2xl text-ivoire">{s.title}</h3>
              <p className="mt-1 leading-relaxed text-ivoire-dim">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
