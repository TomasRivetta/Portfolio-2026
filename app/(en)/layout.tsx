import { RootDocument } from "@/components/root-document";
import { siteMetadata } from "@/lib/metadata";

export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
