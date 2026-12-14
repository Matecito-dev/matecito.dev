import { PRODUCTS, PROJECTS } from "./content";

const views = {
  "vivi-pehuajo": {
    status: "production" as const,
    kind: "Guía local",
    cover: "llanura.webp",
    alt: "Paisaje ilustrado de Vivi Pehuajó con la iglesia y un molino entre campos",
    focus: "83%",
    line: "La agenda de Pehuajó, sus comercios y los datos útiles para hoy.",
    slides: [
      ["home-desktop.png", "Buscador, agenda y servicios de la ciudad"],
      ["parque.webp", "Ilustración del parque para la guía local"],
    ],
  },
  stockcito: {
    status: "production" as const,
    kind: "Gestión comercial",
    cover: "mostrador.webp",
    alt: "Comerciante en el punto de venta junto a Cito, la mascota de Stockcito",
    focus: "95%",
    line: "Ventas de mostrador y tienda online con un solo inventario.",
    slides: [
      ["dashboard.jpg", "Resumen de ventas, caja y reposición"],
      ["pos-terminal.jpg", "Terminal de venta en el mostrador"],
    ],
  },
  zezen: {
    status: "development" as const,
    kind: "Entrenamiento",
    cover: "trail.webp",
    alt: "Dos corredores en un sendero de montaña, imagen de Zezen",
    focus: "86%",
    line: "Rutinas, actividad al aire libre y progreso semanal en el celular.",
    slides: [
      ["app-preview.png", "Inicio y plan de entrenamiento"],
      ["progreso.png", "Seguimiento de actividad y progreso"],
    ],
  },
};

export const portfolio = [...PROJECTS, ...PRODUCTS].map((project) => ({
  ...project,
  ...views[project.id as keyof typeof views],
  base: "/proyectos/" + project.id + "/",
}));
export type Work = (typeof portfolio)[number];
