import { RootDocument } from "@/components/root-document";
import { siteMetadata } from "@/lib/metadata";

export const metadata = siteMetadata("es");

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="es">{children}</RootDocument>;
}
