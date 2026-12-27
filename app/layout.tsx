import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

const title = "Tomas Rivetta | Python Developer | Backend | FastAPI";
const description =
  "Portafolio web de Tomas Rivetta, Python Developer especializado en backend, automatización, extracción de datos y APIs REST con FastAPI, Django y PostgreSQL.";

export const metadata: Metadata = {
  // Netlify define URL durante el build con la dirección pública del sitio.
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Tomas Rivetta",
    locale: "es_AR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  icons: {
    icon: "/assets/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={mono.variable} suppressHydrationWarning>
      <body className="font-mono text-[15px] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
