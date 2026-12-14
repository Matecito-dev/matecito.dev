import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { WHATSAPP_DISPLAY_NUMBER } from "@/lib/content";

export const metadata = pageMetadata("/privacidad");

const apps = [
  {
    name: "ILoveMP3",
    description:
      "Reproductor de música local con radio social y descarga de audio. Esta sección de privacidad aplica solo a ILoveMP3.",
    sections: [
      {
        title: "Datos que recopilamos",
        content: `ILoveMP3 puede recopilar los siguientes datos según las funcionalidades que uses:
• **Cuenta de usuario**: si te registrás, guardamos tu email y nombre de usuario.
• **Token de notificaciones (FCM)**: para enviarte notificaciones push sobre actividad en la radio social.
• **Contenido social**: recomendaciones, me gusta y votos en el muro.
• **Canciones locales**: solo se leen en el dispositivo para reproducir. No se suben a servidores.`,
      },
      {
        title: "Cómo usamos los datos",
        content: `• Para mostrar el muro social y enviarte notificaciones (si las habilitaste).
• No vendemos ni compartimos tus datos con terceros con fines publicitarios.`,
      },
      {
        title: "Servicios de terceros",
        content: `• **Firebase (Google)**: notificaciones push.
• **YouTube / Cobalt**: descargas de audio vía API pública. No almacenamos el contenido descargado.`,
      },
    ],
  },
];

const websiteSections = [
  {
    title: "Analítica del sitio",
    content:
      "Matecito.dev usa Google Analytics 4 para entender el uso general del sitio. La herramienta puede procesar datos técnicos del navegador y del dispositivo, páginas visitadas e interacciones con el sitio. Matecito.dev no tiene registro de cuentas ni formularios propios.",
  },
  {
    title: "Contacto por WhatsApp",
    content:
      "Los botones de contacto abren WhatsApp. Si elegís enviar un mensaje, WhatsApp procesa tu número y el contenido de la conversación según sus propias políticas. Matecito usa la consulta para responderte.",
  },
  {
    title: "Productos y aplicaciones",
    content:
      "El uso de Stockcito, Zezen, Vivi Pehuajó u otras aplicaciones puede implicar datos y finalidades diferentes a los de este sitio. Esta página describe únicamente Matecito.dev y no reemplaza la política de privacidad que corresponda a cada producto.",
  },
];

function renderContent(content: string) {
  return content.split("\n").map((line, i) => {
    if (!line.trim()) return null;
    const parts = line.split(/\*\*(.*?)\*\*/g);
    return (
      <p
        key={i}
        className="mt-2 text-sm leading-relaxed text-ink-muted first:mt-0"
      >
        {parts.map((part, j) =>
          j % 2 === 1 ? (
            <strong key={j} className="font-semibold text-ink">
              {part}
            </strong>
          ) : (
            part
          ),
        )}
      </p>
    );
  });
}

export default function Privacy() {
  const groups = [
    {
      name: "Matecito.dev",
      description: "Analítica y canales de contacto del sitio.",
      sections: websiteSections,
    },
    ...apps,
    {
      name: "Disposiciones generales",
      description: "",
      sections: [
        {
          title: "Contacto",
          content: `Consultas sobre esta política: por WhatsApp al ${WHATSAPP_DISPLAY_NUMBER}.`,
        },
        {
          title: "Menores",
          content: "ILoveMP3 no está dirigida a menores de 13 años.",
        },
        {
          title: "Cambios",
          content:
            "Podemos actualizar esta política. Los cambios relevantes se comunicarán por la app o el sitio.",
        },
      ],
    },
  ];
  return (
    <div className="wrap">
      <JsonLd path="/privacidad" />
      <section className="intro">
        <p className="label">Actualizado el 11 de diciembre de 2026</p>
        <h1 data-enter>
          Privacidad<em>.</em>
        </h1>
      </section>
      <div className="legal">
        <nav aria-label="Índice">
          {groups.map((g, i) => (
            <a key={g.name} href={"#parte-" + i}>
              {g.name}
            </a>
          ))}
        </nav>
        <div>
          {groups.map((g, i) => (
            <section key={g.name} id={"parte-" + i}>
              <h2>{g.name}</h2>
              <p>{g.description}</p>
              {g.sections.map((s) => (
                <div key={s.title}>
                  <h3>{s.title}</h3>
                  {renderContent(s.content)}
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
