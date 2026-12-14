import type { Metadata } from "next";
import { LANDING_PRICE_LABEL } from "./content";

export const SITE_URL = "https://www.matecito.dev";
export const SITE_NAME = "Matecito";

export const pages = {
  "/": {
    name: "Inicio",
    title: "Matecito | Diseño web y software en Pergamino",
    description:
      "Estudio digital de Pergamino, Buenos Aires. Diseñamos sitios web, automatizamos tareas y creamos productos propios como Stockcito, Zezen y Vivi Pehuajó.",
    image: "matecito",
    imageAlt:
      "Matecito.dev — Diseño, código y un buen mate. Estudio digital en Pergamino.",
  },
  "/studio": {
    name: "Matecito Studio",
    title: "Desarrollo web, marketing y automatización | Matecito Studio",
    description:
      "Diseño web, SEO, campañas digitales y automatizaciones para comercios y profesionales en Argentina. Pedí un presupuesto al equipo de Matecito en Pergamino.",
    image: "studio",
    imageAlt: "Matecito Studio — Desarrollo web y marketing digital",
  },
  "/landing-pages": {
    name: "Landing pages",
    title: `Landing pages desde $${LANDING_PRICE_LABEL} ARS | Matecito Studio`,
    description: `Diseño de landing pages en Argentina desde $${LANDING_PRICE_LABEL} ARS. Incluye diseño para celulares, SEO básico, WhatsApp y publicación. Consultá el alcance y la vigencia.`,
    image: "landing-pages",
    imageAlt: "Landing pages de Matecito con diseño web, SEO y WhatsApp",
  },
  "/proyectos": {
    name: "Proyectos",
    title: "Stockcito, Vivi Pehuajó y Zezen | Proyectos de Matecito",
    description:
      "Explorá los proyectos de Matecito. Conocé Stockcito para gestionar comercios, la guía local Vivi Pehuajó y Zezen, nuestra plataforma de entrenamiento en desarrollo.",
    image: "proyectos",
    imageAlt: "Proyectos propios de Matecito — Vivi Pehuajó, Stockcito y Zezen",
  },
  "/privacidad": {
    name: "Privacidad",
    title: "Política de privacidad de Matecito.dev e ILoveMP3",
    description:
      "Conocé cómo Matecito.dev usa Google Analytics y WhatsApp, qué datos procesa ILoveMP3 y cómo contactarnos por consultas de privacidad.",
    image: "privacidad",
    imageAlt: "Política de privacidad de Matecito.dev e ILoveMP3",
  },
};

export type PagePath = keyof typeof pages;
export function pageMetadata(path: PagePath): Metadata {
  const { title, description, image, imageAlt } = pages[path];
  const url = SITE_URL + path;
  const images = [
    {
      url: SITE_URL + "/social/" + image + ".png",
      width: 1200,
      height: 630,
      type: "image/png",
      alt: imageAlt,
    },
  ];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "es_AR",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
