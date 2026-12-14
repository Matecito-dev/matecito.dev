import { Mate } from "@/components/Mate";
import Link from "next/link";
import { ArrowUpRight, Code2, Megaphone, Sparkles } from "lucide-react";
import { STUDIO_WHATSAPP_URL } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = pageMetadata("/studio");

const CAPABILITIES = [
  {
    icon: Code2,
    title: "Desarrollo web",
    body: "Diseñamos sitios y landing pages que se adaptan al celular. Organizamos tus servicios, ejemplos de trabajo y formas de contacto para que sea fácil pedir un presupuesto.",
  },
  {
    icon: Megaphone,
    title: "Marketing digital",
    body: "Investigamos cómo buscan tus clientes, optimizamos el contenido para buscadores y medimos qué campañas generan consultas.",
  },
  {
    icon: Sparkles,
    title: "Automatizaciones",
    body: "Conectamos formularios, planillas y avisos. Cuando alguien pide una cotización, tu equipo puede recibir los datos sin tener que copiarlos a mano.",
  },
];

export default function StudioPage() {
  return (
    <div className="wrap">
      <JsonLd path="/studio" />
      <section className="hero">
        <div>
          <p className="label" data-enter>
            Matecito Studio
          </p>
          <h1 data-enter>
            Tu negocio,
            <br />
            <em>en línea.</em>
          </h1>
          <p className="lead" data-enter>
            Desde Pergamino diseñamos sitios web, gestionamos campañas y
            automatizamos tareas para comercios y profesionales de toda
            Argentina.
          </p>
          <div className="actions" data-enter>
            <a className="pill" href={STUDIO_WHATSAPP_URL}>
              Pedir presupuesto <ArrowUpRight />
            </a>
            <Link className="plain" href="/proyectos">
              Ver proyectos <ArrowUpRight />
            </Link>
          </div>
        </div>
        <div data-enter>
          <Mate />
        </div>
      </section>
      <div className="services">
        {CAPABILITIES.map(({ icon: Icon, title, body }) => (
          <section key={title} data-rise>
            <Icon />
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
      <section className="feature split" data-rise>
        <div>
          <p className="label">Landing pages</p>
          <h2>Una página para empezar</h2>
          <p>Mostrá lo que ofrecés y recibí consultas por WhatsApp.</p>
        </div>
        <Link className="pill dark" href="/landing-pages">
          Ver precio de la landing <ArrowUpRight />
        </Link>
      </section>
    </div>
  );
}
