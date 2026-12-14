import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Gallery } from "./Gallery";
import { ProjectStatus } from "./ProjectStatus";
import { portfolio } from "@/lib/portfolio";

export function Showcase() {
  return (
    <div className="wrap">
      <section className="intro">
        <p className="label" data-enter>
          Portfolio de Matecito
        </p>
        <h1 data-enter>
          Proyectos
          <em>.</em>
        </h1>
        <nav className="actions" aria-label="Ir a la ficha" data-enter>
          {portfolio.map((p) => (
            <a key={p.id} className="chip" href={"#" + p.id}>
              {p.title}
              <ArrowDown />
            </a>
          ))}
        </nav>
      </section>
      {portfolio.map((p) => (
        <article id={p.id} key={p.id} className="work" data-rise>
          <div>
            <div className="projectMeta">
              <p className="label">{p.kind}</p>
              <ProjectStatus status={p.status} />
            </div>
            <h2>{p.title}</h2>
            <p className="lead">{p.description}</p>
            {p.id !== "vivi-pehuajo" && (
              <ul className="tools">
                {(p.id === "stockcito"
                  ? [
                      "Punto de venta y caja",
                      "Inventario y reposición",
                      "Tienda online",
                    ]
                  : [
                      "Planes y rutinas",
                      "Registro de actividad",
                      "Progreso semanal",
                    ]
                ).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            <a
              className="pill dark"
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visitar {p.title}
              <ArrowUpRight />
            </a>
          </div>
          <Gallery work={p} />
        </article>
      ))}
      <div className="blockspace">
        <Link className="plain" href="/studio">
          Conocer Matecito Studio <ArrowUpRight />
        </Link>
      </div>
    </div>
  );
}
