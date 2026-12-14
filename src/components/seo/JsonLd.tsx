import { pages, SITE_URL, SITE_NAME, type PagePath } from "@/lib/seo";
import {
  LANDING_PRICE_ARS,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from "@/lib/content";
import { portfolio } from "@/lib/portfolio";

const organization = {
  "@type": "Organization",
  "@id": SITE_URL + "/#organization",
  name: SITE_NAME,
  alternateName: "Matecito.dev",
  url: SITE_URL + "/",
  logo: SITE_URL + "/social/logo.png",
  description: pages["/"].description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pergamino",
    addressRegion: "Buenos Aires",
    addressCountry: "AR",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Atención al cliente",
    telephone: "+" + WHATSAPP_NUMBER,
    url: WHATSAPP_URL,
    availableLanguage: "es",
  },
  sameAs: ["https://github.com/Matecito-dev"],
};
const provider = { "@id": organization["@id"] };
const website = {
  "@type": "WebSite",
  "@id": SITE_URL + "/#website",
  name: SITE_NAME,
  alternateName: "Matecito.dev",
  url: SITE_URL + "/",
  inLanguage: "es-AR",
  publisher: provider,
};

function mainEntity(path: PagePath) {
  const url = SITE_URL + path;
  if (path === "/") return provider;
  if (path === "/proyectos")
    return {
      "@type": "ItemList",
      name: "Proyectos de Matecito",
      itemListElement: portfolio.map((work, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          "@id": url + "#" + work.id,
          name: work.title,
          description: work.description,
          url: work.href,
          image: SITE_URL + work.base + work.cover,
          creator: provider,
          creativeWorkStatus:
            work.status === "production" ? "En producción" : "En desarrollo",
        },
      })),
    };
  if (path === "/studio")
    return {
      "@type": "OfferCatalog",
      name: "Servicios de Matecito Studio",
      itemListElement: [
        "Diseño y desarrollo web",
        "Marketing digital",
        "Automatizaciones",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          provider,
          areaServed: "Argentina",
        },
      })),
    };
  if (path === "/landing-pages")
    return {
      "@type": "Service",
      name: "Diseño y desarrollo de landing pages",
      provider,
      url,
      areaServed: "Argentina",
      description: pages[path].description,
      offers: {
        "@type": "Offer",
        url,
        seller: provider,
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: LANDING_PRICE_ARS,
          priceCurrency: "ARS",
        },
      },
    };
}

export function JsonLd({ path }: { path: PagePath }) {
  const { title, description, image } = pages[path];
  const url = SITE_URL + path;
  const trail: PagePath[] =
    path === "/landing-pages" ? ["/", "/studio", path] : ["/", path];
  const page = {
    "@type": path === "/proyectos" ? "CollectionPage" : "WebPage",
    "@id": url + "#page",
    name: title,
    url,
    description,
    inLanguage: "es-AR",
    isPartOf: { "@id": website["@id"] },
    publisher: provider,
    image: SITE_URL + "/social/" + image + ".png",
    mainEntity: mainEntity(path),
    breadcrumb:
      path === "/"
        ? undefined
        : {
            "@type": "BreadcrumbList",
            itemListElement: trail.map((route, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: pages[route].name,
              item: SITE_URL + route,
            })),
          },
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [organization, website, page],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
