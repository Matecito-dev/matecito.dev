import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Mate } from "@/components/Mate";

export const metadata = { title: "Página no encontrada | Matecito" };

export default function NotFound() {
  return (
    <section className="wrap hero">
      <div>
        <p className="label" data-enter>
          Error 404
        </p>
        <h1 data-enter>
          Esta página <em>no existe.</em>
        </h1>
        <p className="lead">
          Podés volver al inicio o explorar los proyectos de Matecito.
        </p>
        <div className="actions">
          <Link className="pill" href="/">
            <ArrowLeft /> Volver al inicio
          </Link>
          <Link className="plain" href="/proyectos">
            Ver proyectos
          </Link>
        </div>
      </div>
      <Mate />
    </section>
  );
}
