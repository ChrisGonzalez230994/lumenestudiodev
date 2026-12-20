import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/lumen/Header";
import { Hero } from "@/components/lumen/Hero";
import { Services } from "@/components/lumen/Services";
import { About } from "@/components/lumen/About";
import { Included } from "@/components/lumen/Included";
import { Process } from "@/components/lumen/Process";
import { Effects } from "@/components/lumen/Effects";
import { Clouds } from "@/components/lumen/Clouds";
import { Preloader } from "@/components/lumen/Preloader";

import { Portfolio } from "@/components/lumen/Portfolio";
import { FAQ } from "@/components/lumen/FAQ";
import { FinalCTA } from "@/components/lumen/FinalCTA";
import { Contact } from "@/components/lumen/Contact";
import { Footer } from "@/components/lumen/Footer";
import { FloatingWhatsApp } from "@/components/lumen/FloatingWhatsApp";
import { LanguageProvider } from "@/lib/i18n";

const TITLE = "Lumen — Soluciones digitales en Mar del Plata";
const DESCRIPTION =
  "Estudio digital en Mar del Plata: landing pages, portfolios, catálogos con pedidos por WhatsApp, sitios institucionales y e-commerce. Precios claros y entrega en días.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Lumen",
  description: DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mar del Plata",
    addressRegion: "Buenos Aires",
    addressCountry: "AR",
  },
  email: "hola@lumendev.estudio",
  sameAs: ["https://instagram.com/lumendev.estudio"],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
      <main className="lumen-v2 relative isolate min-h-screen overflow-x-clip">
        <Preloader />
        <Effects />
        <Clouds />
        <Header />
        <Hero />
        <Included />
        <Services />
        <Process />
        <Portfolio />
        <About />
        <FAQ />
        <FinalCTA />
        <Contact />
        <Footer />
        <FloatingWhatsApp />
      </main>
    </LanguageProvider>
  );
}
