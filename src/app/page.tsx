import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Code2,
  Megaphone,
  Workflow,
} from "lucide-react";
import { LANDING_PRICE_LABEL, STUDIO_WHATSAPP_URL } from "@/lib/content";
import { Mate } from "@/components/Mate";
import { portfolio } from "@/lib/portfolio";
import { ProjectStatus } from "@/components/ProjectStatus";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = pageMetadata("/");

const services = [
  {
    icon: Code2,
    title: "Diseño y desarrollo web",
    body: "Armamos una web que muestre tus servicios, se lea bien en el celular y lleve las consultas a tu WhatsApp.",
  },
  {
    icon: Megaphone,
    title: "Marketing digital",
    body: "Trabajamos en el posicionamiento en buscadores, preparamos contenidos y medimos qué campañas generan consultas.",
  },
  {
    icon: Workflow,
    title: "Automatizaciones",
    body: "Conectamos las herramientas que ya usás. Por ejemplo, cada consulta de tu web puede guardarse en una planilla y avisarle a tu equipo.",
  },
];

export default function Home() {
  return (
    <div className="wrap">
      <JsonLd path="/" />
      <section className="hero">
        <div>
          <p data-enter className="label">
            <MapPin size={16} /> Pergamino, Argentina
          </p>
          <h1 data-enter>
            Diseño, código
            <br />y un buen{" "}
            <em>
              mate.
              <svg viewBox="0 0 220 18" aria-hidden="true">
                <path d="M3 15Q94 -2 216 9Q120 6 68 17" />
              </svg>
            </em>
          </h1>
          <p data-enter className="lead">
            Somos Matecito, un estudio digital independiente. Creamos productos
            propios y desarrollamos sitios web para negocios.
          </p>
          <div className="actions" data-enter>
            <a className="pill" href="#trabajos">
              Ver proyectos <ArrowDown />
            </a>
            <Link href="/studio" className="plain">
              Conocer Studio <ArrowUpRight />
            </Link>
          </div>
        </div>
        <div data-enter>
          <Mate />
        </div>
      </section>
      <section id="trabajos" className="blockspace">
        <div className="split heading">
          <h2>
            Proyectos <em>propios</em>
          </h2>
          <Link
            className="plain"
            href="/proyectos"
            aria-label="Ver todos los proyectos"
          >
            Ver todos <ArrowRight />
          </Link>
        </div>
        <div className="covers">
          {portfolio.map((p) => (
            <Link
              data-rise
              className="cover"
              key={p.id}
              href={"/proyectos#" + p.id}
            >
              <div className="art">
                <Image
                  src={p.base + p.cover}
                  alt={p.alt}
                  fill
                  loading={p.id === "vivi-pehuajo" ? "eager" : "lazy"}
                  sizes="(max-width:760px) 150vw, 64vw"
                  style={{ objectPosition: p.focus }}
                />
                <ProjectStatus status={p.status} />
              </div>
              <div className="split">
                <h3>{p.title}</h3>
                <ArrowUpRight />
              </div>
              <p>{p.line}</p>
            </Link>
          ))}
        </div>
      </section>
      <section
        className="feature studioHome"
        id="studio"
        aria-labelledby="studio-title"
      >
        <div data-rise>
          <p className="label">Matecito Studio</p>
          <h2 id="studio-title">Tu negocio en la web</h2>
          <p>
            Te acompañamos desde la primera página hasta el seguimiento de cada
            consulta.
          </p>
          <div className="actions">
            <a className="pill dark" href={STUDIO_WHATSAPP_URL}>
              Pedir presupuesto <ArrowUpRight />
            </a>
            <Link href="/studio" className="plain">
              Conocer Studio <ArrowRight />
            </Link>
          </div>
        </div>
        <div>
          {services.map(({ icon: Icon, title, body }) => (
            <div className="studioService" key={title} data-rise>
              <Icon aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
        <Link className="studioOffer split" href="/landing-pages">
          <span>Landing pages desde &#36;{LANDING_PRICE_LABEL} ARS</span>
          <span className="plain">
            Ver qué incluye <ArrowRight />
          </span>
        </Link>
      </section>
    </div>
  );
}
