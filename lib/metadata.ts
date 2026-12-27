import type { Metadata } from "next";
import type { Lang } from "./dictionaries";

const title = "Tomas Rivetta | Python Developer | Backend | FastAPI";

const content = {
  es: {
    path: "/",
    locale: "es_AR",
    description:
      "Portafolio web de Tomas Rivetta, Python Developer especializado en backend, automatización, extracción de datos y APIs REST con FastAPI, Django y PostgreSQL.",
  },
  en: {
    path: "/en",
    locale: "en_US",
    description:
      "Portfolio of Tomas Rivetta, Python Developer specialized in backend, automation, data extraction and REST APIs with FastAPI, Django and PostgreSQL.",
  },
};

const image = {
  url: "/assets/og.png",
  width: 1200,
  height: 630,
  alt: "Tomas Rivetta — Python Developer",
};

export function siteMetadata(lang: Lang): Metadata {
  const { path, locale, description } = content[lang];

  return {
    // Netlify define URL durante el build con la dirección pública del sitio.
    metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
    title,
    description,
    alternates: {
      canonical: path,
      languages: { es: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Tomas Rivetta",
      locale,
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    icons: { icon: "/assets/favicon.svg" },
  };
}
