import type { Metadata, Viewport } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Cape Coral Roof | Southwest Florida Roofing Connection", template: "%s | Cape Coral Roof" },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Roofing lead generation",
  keywords: ["Cape Coral roofing","roof repair Cape Coral","roof replacement Cape Coral","Southwest Florida roofing contractors","roof inspection","storm damage roofing","commercial roofing"],
  alternates: { canonical: siteConfig.url },
  openGraph: { title:"Cape Coral Roof", description:siteConfig.description, url:siteConfig.url, siteName:siteConfig.name, locale:"en_US", type:"website" },
  twitter: { card:"summary_large_image", title:"Cape Coral Roof", description:siteConfig.description },
  robots: { index:true, follow:true, googleBot:{ index:true, follow:true, "max-image-preview":"large", "max-snippet":-1, "max-video-preview":-1 } }
};

export const viewport: Viewport = { themeColor:"#090909", colorScheme:"light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
