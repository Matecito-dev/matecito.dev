export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  href: string;
  category: string;
  wordmark?: string;
  imageAspectRatio?: "wide" | "portrait";
  images: ProjectImage[];
}

export const WHATSAPP_NUMBER = "5491124025239";
export const WHATSAPP_DISPLAY_NUMBER = "+54 9 11 2402-5239";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola, quiero contactar con Matecito."
)}`;

export const STUDIO_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola, quiero consultar por los servicios de Matecito Studio."
)}`;

export const LANDING_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola, quiero consultar por una landing page de Matecito Studio."
)}`;

export const LANDING_PRICE_ARS = 50_000;
export const LANDING_PRICE_LABEL = new Intl.NumberFormat("es-AR").format(LANDING_PRICE_ARS);

export const PRODUCTS: Project[] = [
  {
    id: "stockcito",
    title: "Stockcito",
    description:
      "Un sistema de gestión para comercios argentinos que reúne ventas en el mostrador, inventario y tienda online. El stock se mantiene conectado para que el negocio pueda vender desde distintos canales con más orden.",
    href: "https://www.stockcito.com/",
    category: "Gestión comercial · Argentina",
    imageAspectRatio: "wide",
    images: [
      {
        src: "/proyectos/stockcito/dashboard.jpg",
        alt: "Panel de Stockcito con resumen de ventas, stock crítico, reposición y arqueo de caja",
        caption: "Ventas, inventario y caja en una misma vista.",
      },
      {
        src: "/proyectos/stockcito/pos-terminal.jpg",
        alt: "Terminal de punto de venta de Stockcito",
        caption: "Un punto de venta conectado al inventario.",
      },
    ],
  },
  {
    id: "zezen",
    title: "Zezen",
    description:
      "Una plataforma de entrenamiento para organizar rutinas, registrar actividad y seguir tu progreso, solo o junto a tu gimnasio.",
    href: "https://www.zezen.app",
    category: "Entrenamiento · Fitness",
    imageAspectRatio: "portrait",
    wordmark: "/proyectos/zezen/zezen-wordmark.png",
    images: [
      {
        src: "/proyectos/zezen/daily-home.webp",
        alt: "Pantalla de inicio de Zezen con rutinas, actividad y progreso semanal",
        caption: "Tu espacio para entrenar a tu ritmo.",
      },
      {
        src: "/proyectos/zezen/weekly-progress.webp",
        alt: "Resumen semanal de entrenamientos, ejercicios y nuevos récords en Zezen",
        caption: "Tu semana, de un vistazo.",
      },
      {
        src: "/proyectos/zezen/quick-actions.webp",
        alt: "Acciones rápidas de Zezen para elegir una rutina, registrar actividad o buscar un gimnasio",
        caption: "Elegí cómo querés moverte.",
      },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "vivi-pehuajo",
    title: "Vivi Pehuajó",
    description:
      "Una plataforma local para vivir, visitar y trabajar en Pehuajó. Reúne agenda, comercios, empleos e información útil. Las fichas muestran sus fuentes y cuándo se revisaron, y la comunidad puede enviar aportes para revisión.",
    href: "https://www.vivipehuajo.ar/",
    category: "Plataforma local · Pehuajó",
    imageAspectRatio: "portrait",
    images: [
      {
        src: "/proyectos/vivi-pehuajo/emblema.webp",
        alt: "Emblema de Vivi Pehuajó con la iglesia, los campos y un camino al atardecer",
        caption: "Pehuajó, todo más cerca.",
      },
    ],
  },
];
