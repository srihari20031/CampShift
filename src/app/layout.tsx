import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import LenisProvider from "@/components/providers/LenisProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Nav from "@/components/layout/Nav";
import Cursor from "@/components/ui/Cursor";
import Preloader from "@/components/ui/Preloader";
import Footer from "@/components/layout/Footer";

const display = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const sans = Inter({ variable: "--font-inter", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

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
      className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable} antialiased`}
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
          <Cursor />
          <ScrollProgress />
          <Nav />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
