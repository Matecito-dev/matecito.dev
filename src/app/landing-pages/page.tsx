import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { WhatsAppButton } from "@/components/ContactCta";
import { LANDING_PRICE_LABEL, LANDING_WHATSAPP_URL } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = pageMetadata("/landing-pages");

const INCLUDED = [
  "Diseño personalizado para tu negocio",
  "Una página responsive para celular y desktop",
  "Estructura pensada para generar consultas",
  "SEO técnico y on-page básico",
  "Botón y mensaje directo a WhatsApp",
  "Publicación en Vercel y conexión de dominio",
];

const FAQS = [
  {
    question: "¿Cuándo conviene una landing page?",
    answer:
      "Si querés promocionar un servicio, un evento o una campaña con un objetivo claro, una landing concentra la información y el contacto en una sola página. Si necesitás un catálogo con pagos o varias líneas de negocio, conviene evaluar una tienda o un sitio con varias páginas.",
  },
  {
    question: `¿Qué incluye la landing de $${LANDING_PRICE_LABEL}?`,
    answer:
      "Incluye una página con secciones para presentar tu oferta, diseño adaptable a celulares, estructura de contenidos, SEO base, integración con WhatsApp y publicación en Vercel. Si ya tenés dominio, también lo conectamos.",
  },
  {
    question: "¿El dominio está incluido?",
    answer:
      "No. El dominio y cualquier servicio pago de terceros se abonan por separado. Podemos ayudarte a elegirlo y conectarlo.",
  },
  {
    question: "¿Tengo que enviar textos e imágenes?",
    answer:
      "Trabajamos a partir de la información y el material que tengas. Te ayudamos a ordenar el mensaje para que la propuesta sea clara. Si necesitás producción de contenido, la cotizamos aparte.",
  },
  {
    question: "¿Después puedo sumar más secciones o funciones?",
    answer:
      "Sí. La landing puede crecer con nuevas páginas, formularios, analítica, campañas o automatizaciones. Esas mejoras se presupuestan según el alcance.",
  },
];

export default function Landing() {
  return (
    <div className="wrap">
      <JsonLd path="/landing-pages" />
      <section className="offer">
        <div>
          <p className="label" data-enter>
            <Link href="/studio">Matecito Studio</Link>
          </p>
          <h1 data-enter>
            Landing <em>pages.</em>
          </h1>
          <p className="lead" data-enter>
            Una página para explicar tu servicio, mostrar tu trabajo y recibir
            consultas por WhatsApp.
          </p>
          <a className="plain" href="#preguntas">
            Preguntas frecuentes ↓
          </a>
        </div>
        <div className="price" id="incluye" data-enter>
          <p className="label">Precio de referencia</p>
          <h2>Desde &#36;{LANDING_PRICE_LABEL} ARS</h2>
          <ul>
            {INCLUDED.map((t) => (
              <li key={t}>
                <Check />
                {t}
              </li>
            ))}
          </ul>
          <WhatsAppButton href={LANDING_WHATSAPP_URL}>
            Consultar disponibilidad
          </WhatsAppButton>
          <p>Confirmá el precio al consultar. El dominio se paga aparte.</p>
        </div>
      </section>
      <section id="proceso" className="blockspace" data-rise>
        <h2>Cómo trabajamos</h2>
        <div className="services">
          {[
            "Nos contás qué vendés y a quién querés llegar.",
            "Ordenamos el contenido, diseñamos y desarrollamos tu página.",
            "Revisamos juntos, conectamos tu dominio y publicamos.",
          ].map((t, i) => (
            <section key={t}>
              <b>0{i + 1}</b>
              <p>{t}</p>
            </section>
          ))}
        </div>
        <p>
          Las campañas, la producción de contenido y las automatizaciones se
          cotizan por separado.{" "}
          <Link className="underline" href="/studio">
            Ver servicios de Matecito Studio
          </Link>
        </p>
      </section>
      <section className="faq" id="preguntas">
        <h2>Preguntas frecuentes</h2>
        {FAQS.map((q) => (
          <details key={q.question}>
            <summary>
              {q.question}
              <Plus />
            </summary>
            <p>{q.answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
