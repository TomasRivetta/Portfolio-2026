import { JetBrains_Mono } from "next/font/google";
import { Providers } from "@/app/providers";
import type { Lang } from "@/lib/dictionaries";
import "@/app/globals.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

// Documento HTML común a las dos versiones del sitio (/ y /en).
export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={mono.variable} suppressHydrationWarning>
      <body className="font-mono text-[15px] antialiased">
        <Providers lang={lang}>{children}</Providers>
      </body>
    </html>
  );
}
