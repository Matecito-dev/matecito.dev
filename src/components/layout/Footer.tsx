import Link from "next/link";
import { ArrowUp } from "lucide-react";
export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <span>© {new Date().getFullYear()} Matecito · Pergamino, AR</span>
        <Link href="/studio">Studio</Link>
        <Link href="/landing-pages">Landing pages</Link>
        <Link href="/privacidad">Privacidad</Link>
        <a href="https://github.com/Matecito-dev">GitHub</a>
        <a href="#main-content" aria-label="Volver arriba">
          <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
