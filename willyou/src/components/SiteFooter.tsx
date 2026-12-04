import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-or/10 py-8 text-center text-sm text-ivoire-dim/70">
      <p className="font-serif text-lg text-ivoire-dim">WillYou</p>
      <p className="mt-1">Gratuit · Sans compte · Sans publicité</p>
      <nav className="mt-4 flex justify-center gap-6">
        <Link href="/confidentialite" className="underline-offset-4 hover:text-ivoire hover:underline">
          Confidentialité
        </Link>
      </nav>
    </footer>
  );
}
