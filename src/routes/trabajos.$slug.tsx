import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Header } from "@/components/lumen/Header";
import { Footer } from "@/components/lumen/Footer";
import { Effects } from "@/components/lumen/Effects";
import { Clouds } from "@/components/lumen/Clouds";
import { FloatingWhatsApp } from "@/components/lumen/FloatingWhatsApp";
import { LanguageProvider } from "@/lib/i18n";
import { CASES, caseImg, getCase, type CaseStudy } from "@/lib/cases-data";

export const Route = createFileRoute("/trabajos/$slug")({
  loader: ({ params }) => {
    const c = getCase(params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — Trabajos de Lumen` : "Trabajos de Lumen";
    const description = loaderData?.desc ?? "";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(loaderData
          ? [{ property: "og:image", content: caseImg(loaderData.slug, "hero") }]
          : []),
      ],
    };
  },
  component: CasePage,
});

const WHATSAPP = (name: string) =>
  "https://wa.me/5492236195381?text=" +
  encodeURIComponent(`¡Hola Lumen! Vi el trabajo de ${name} y quiero algo así para mi negocio.`);

/* ---------- Tilted collage that drifts with scroll ---------- */

function Collage({ c }: { c: CaseStudy }) {
  const ref = useRef<HTMLDivElement>(null);
  const imgs = ["hero", ...Array.from({ length: c.shots }, (_, i) => i + 1)];
  // 4 columns, each one starting at a different image
  const cols = [0, 2, 4, 1].map((start) =>
    Array.from({ length: 5 }, (_, i) => imgs[(start + i * 2) % imgs.length]),
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colEls = [...el.querySelectorAll<HTMLElement>("[data-col]")];
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height); // 0 → 1
      colEls.forEach((col, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        col.style.transform = `translate3d(0, ${dir * (p - 0.5) * 260}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [c.slug]);

  return (
    <div
      ref={ref}
      className="case-collage stripe-gradient relative z-10 h-[70vh] overflow-hidden sm:h-[95vh]"
      aria-hidden="true"
    >
      <div className="case-collage-plane absolute left-1/2 top-1/2 grid w-[190%] grid-cols-4 gap-4 sm:w-[150%] sm:gap-6">
        {cols.map((col, i) => (
          <div key={i} data-col className="flex flex-col gap-4 will-change-transform sm:gap-6">
            {col.map((f, j) => (
              <img
                key={j}
                src={caseImg(c.slug, f)}
                alt=""
                width={1440}
                height={900}
                loading={i < 3 && j < 3 ? "eager" : "lazy"}
                className="block aspect-[16/10] w-full rounded-xl object-cover object-top shadow-[0_24px_60px_-20px_rgba(20,10,40,0.55)] ring-1 ring-white/30"
              />
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_50%,transparent,rgba(20,10,40,0.35))]" />
    </div>
  );
}

/* ---------- Image that reveals when it enters the screen ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".case-shot");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  });
}

function Shot({ src, alt, domain }: { src: string; alt: string; domain: string }) {
  return (
    <figure className="case-shot overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_30px_80px_-40px_rgba(26,26,26,0.45)]">
      <div className="flex items-center gap-3 border-b border-black/[0.06] bg-[#F4F4F6] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
        </span>
        <span className="mx-auto max-w-[70%] truncate font-mono text-[11px] text-[#5E5E6E]">
          {domain}
        </span>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      <div className="overflow-hidden">
        <img
          src={src}
          alt={alt}
          width={1440}
          height={900}
          loading="lazy"
          className="case-shot-img block aspect-[16/10] w-full object-cover object-top"
        />
      </div>
    </figure>
  );
}

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="case-shot relative rounded-[1.8rem] border border-white/15 bg-[#0B0B10] p-1.5 shadow-[0_30px_70px_-30px_rgba(26,26,26,0.6)]">
      <div className="overflow-hidden rounded-[1.4rem] bg-white">
        <img
          src={src}
          alt={alt}
          width={390}
          height={844}
          loading="lazy"
          className="case-shot-img block aspect-[390/844] w-full object-cover object-top"
        />
      </div>
    </figure>
  );
}

/* ---------- Page ---------- */

function InfoRow({
  label,
  color,
  children,
}: {
  label: string;
  color: string;
  children: ReactNode;
}) {
  return (
    <div className="border-t border-black/10 py-3.5">
      <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E5E6E]">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} aria-hidden="true" />
        {label}
      </dt>
      <dd className="mt-2 text-[15px] leading-relaxed text-[#1A1A1A]">{children}</dd>
    </div>
  );
}

function CasePage() {
  const c = Route.useLoaderData() as CaseStudy;
  const idx = CASES.findIndex((x) => x.slug === c.slug);
  const next = CASES[(idx + 1) % CASES.length];
  useReveal();

  const desktop = Array.from({ length: c.shots }, (_, i) => i + 1);
  const firstHalf = desktop.slice(0, 3);
  const secondHalf = desktop.slice(3);

  return (
    <LanguageProvider>
      <main className="lumen-v2 relative isolate min-h-screen overflow-x-clip">
        <Effects />
        <Clouds />
        <Header base="/" />

        {/* Title stays put while the collage slides over it */}
        <section className="relative">
          <div className="sticky top-0 z-0 overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
            <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#6B21C8] opacity-[0.16] blur-[110px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-[#F97316] opacity-[0.14] blur-[100px]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-1/3 top-1/2 h-72 w-72 rounded-full bg-[#C0186E] opacity-[0.10] blur-[100px]" />
            <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
              <div className="case-rise flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                <span className="text-[#6B21C8]">Caso {String(idx + 1).padStart(2, "0")}</span>
                <span className="stripe-gradient h-px w-10" />
                <span className="text-[#C0186E]">{c.industry}</span>
              </div>
              <h1 className="case-rise mt-5 text-5xl font-semibold leading-[0.95] tracking-tight text-[#1A1A1A] [animation-delay:80ms] sm:text-7xl lg:text-[7.5rem]">
                {c.name}
              </h1>
              <span aria-hidden="true" className="case-rise stripe-gradient mt-7 block h-1.5 w-28 rounded-full [animation-delay:120ms]" />
              <p className="case-rise mt-5 font-mono text-xs uppercase tracking-[0.16em] text-[#5E5E6E] [animation-delay:160ms]">
                Producto: <span className="text-[#1A1A1A]">{c.type}</span>
              </p>
            </div>
          </div>
          <Collage c={c} />
        </section>

        {/* Images scroll by, info stays fixed */}
        <section className="case-body relative z-10 overflow-x-clip bg-[linear-gradient(180deg,#F5EEFF_0%,#FCEFF6_45%,#FFF4EA_100%)] py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
            <aside className="lg:order-2">
              <div className="relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white/85 p-6 shadow-[0_30px_80px_-50px_rgba(107,33,200,0.55)] backdrop-blur-sm sm:p-7 lg:sticky lg:top-24">
                <span aria-hidden="true" className="stripe-gradient absolute inset-x-0 top-0 h-1.5" />
                <p className="text-xl font-medium leading-snug text-[#1A1A1A] sm:text-2xl">{c.desc}</p>
                <dl className="mt-6">
                  <InfoRow label="Link" color="#6B21C8">
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-[#C0186E]"
                    >
                      {c.domain}
                    </a>
                  </InfoRow>
                  <InfoRow label="Fecha" color="#C0186E">{c.date}</InfoRow>
                  <InfoRow label="Servicios" color="#F97316">
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm lg:grid-cols-1 xl:grid-cols-2">
                      {c.services.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </InfoRow>
                  <InfoRow label="Tecnologías" color="#F5A623">
                    <ul className="flex flex-wrap gap-1.5">
                      {c.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-[#6B21C8]/15 bg-[#6B21C8]/[0.06] px-2.5 py-1 font-mono text-[11px] text-[#4B1590]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </InfoRow>
                </dl>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic stripe-gradient mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(192,24,110,0.6)] transition-transform hover:-translate-y-0.5"
                >
                  Visitar el sitio <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
                  <a
                    href="/#portfolio"
                    className="inline-flex items-center gap-1.5 text-[#5E5E6E] transition-colors hover:text-black"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos los trabajos
                  </a>
                  <a
                    href={WHATSAPP(c.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#C0186E] hover:text-[#6B21C8]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" /> Quiero algo así
                  </a>
                </div>
              </div>
            </aside>

            <div className="flex min-w-0 flex-col gap-10 sm:gap-14 lg:order-1">
              <Shot
                src={caseImg(c.slug, "hero")}
                alt={`Portada del sitio de ${c.name}`}
                domain={c.domain}
              />
              {firstHalf.map((n) => (
                <Shot
                  key={n}
                  src={caseImg(c.slug, n)}
                  alt={`Sección del sitio de ${c.name}`}
                  domain={c.domain}
                />
              ))}
              <div className="relative grid grid-cols-3 gap-3 overflow-hidden rounded-3xl bg-[#14141C] px-4 py-10 sm:gap-8 sm:px-14 sm:py-16">
                <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#6B21C8] opacity-60 blur-[90px]" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-[#C0186E] opacity-50 blur-[90px]" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-1/4 h-56 w-56 rounded-full bg-[#F97316] opacity-30 blur-[90px]" />
                {[1, 2, 3].map((m) => (
                  <Phone
                    key={m}
                    src={caseImg(c.slug, `m${m}`)}
                    alt={`Versión celular del sitio de ${c.name}`}
                  />
                ))}
              </div>
              {secondHalf.map((n) => (
                <Shot
                  key={n}
                  src={caseImg(c.slug, n)}
                  alt={`Sección del sitio de ${c.name}`}
                  domain={c.domain}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Next case */}
        <section className="case-next relative z-10 bg-[#FFF4EA] pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Link
              to="/trabajos/$slug"
              params={{ slug: next.slug }}
              className="group relative grid items-center gap-8 overflow-hidden rounded-3xl bg-[#14141C] p-4 sm:p-6 md:grid-cols-[1fr_1.1fr]"
            >
              <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 h-80 w-80 rounded-full bg-[#6B21C8] opacity-50 blur-[90px] transition-opacity duration-500 group-hover:opacity-70" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#F97316] opacity-30 blur-[90px]" />
              <div className="relative px-2 sm:px-4">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/50">
                  Siguiente proyecto
                </span>
                <span className="mt-3 block text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  {next.name}
                </span>
                <span className="mt-3 block text-sm text-white/60">
                  {next.type} · {next.industry}
                </span>
                <span className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-all group-hover:border-transparent group-hover:bg-white group-hover:text-[#1A1A1A]">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10">
                <img
                  src={caseImg(next.slug, "hero")}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          </div>
        </section>

        <div className="case-foot relative z-10 bg-[#FAFAFA]">
          <Footer base="/" />
        </div>
        <FloatingWhatsApp />
      </main>
    </LanguageProvider>
  );
}
