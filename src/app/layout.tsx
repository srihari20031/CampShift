import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import LenisProvider from "@/components/providers/LenisProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Nav from "@/components/layout/Nav";
import Preloader from "@/components/ui/Preloader";
import Footer from "@/components/layout/Footer";

const sans = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description:
    "CampShift is a two-developer studio: solo projects by Sri Hari Narayan V and Harish Suriya S, plus flagship work built together.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${sans.variable} ${mono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                { "@type": "Organization", name: site.name, url: site.url, email: site.email },
                { "@type": "Person", name: "Sri Hari Narayan V", worksFor: { "@type": "Organization", name: site.name } },
                { "@type": "Person", name: "Harish Suriya S", worksFor: { "@type": "Organization", name: site.name } },
              ],
            }),
          }}
        />
        <LenisProvider>
          <Preloader />
          <ScrollProgress />
          <Nav />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
