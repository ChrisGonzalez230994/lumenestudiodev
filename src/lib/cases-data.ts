// Case pages shown at /trabajos/$slug.
// Screenshots live in /public/trabajos/<slug>/: hero.jpg, 1..N.jpg (desktop), m1..m3.jpg (mobile).

export type CaseStudy = {
  slug: string;
  name: string;
  url: string;
  domain: string;
  type: string;
  industry: string;
  desc: string;
  date: string;
  services: string[];
  tech: string[];
  shots: number;
  accent: string;
};

const BASE = ["Diseño UI", "Desarrollo web", "Publicación y hosting"];
const MONITOR = "Monitoreo 24/7";
const LOVABLE_STACK = ["React", "TanStack Start", "Tailwind CSS", "Vite", "Vercel"];

export const caseImg = (slug: string, file: string | number) => `/trabajos/${slug}/${file}.jpg`;

export const CASES: CaseStudy[] = [
  {
    slug: "candela",
    name: "Candela Chandía",
    url: "https://candelachandia.com.ar/",
    domain: "candelachandia.com.ar",
    type: "Landing page",
    industry: "Estudio jurídico",
    desc: "Landing para un estudio jurídico penal, con consultas directas a WhatsApp.",
    date: "Octubre 2026",
    services: [...BASE, "Dominio propio", "Versión en inglés", MONITOR],
    tech: ["HTML", "CSS", "JavaScript", "Vercel"],
    shots: 6,
    accent: "#6B21C8",
  },
  {
    slug: "ayelen",
    name: "Ayelén González",
    url: "https://ayelengonzalez.com.ar/",
    domain: "ayelengonzalez.com.ar",
    type: "Portfolio",
    industry: "Imagen y sonido",
    desc: "Portfolio audiovisual para una diseñadora de imagen y sonido.",
    date: "Noviembre 2026",
    services: [...BASE, "Dominio propio", MONITOR],
    tech: ["HTML", "CSS", "JavaScript", "GSAP", "Lenis", "Vercel"],
    shots: 6,
    accent: "#C0186E",
  },
  {
    slug: "litz",
    name: "Litz Evolution Studio",
    url: "https://litzstudioevolution.vercel.app/",
    domain: "litzstudioevolution.vercel.app",
    type: "Landing page",
    industry: "Barbería",
    desc: "Landing para una barbería, con galería de cortes y turnos online.",
    date: "Agosto 2026",
    services: [...BASE, MONITOR],
    tech: LOVABLE_STACK,
    shots: 6,
    accent: "#F5A623",
  },
  {
    slug: "gaspar",
    name: "DimeloGasp",
    url: "https://gasparporfoliodigital.vercel.app/",
    domain: "gasparporfoliodigital.vercel.app",
    type: "Portfolio",
    industry: "Producción musical",
    desc: "Portfolio digital para un productor musical.",
    date: "Octubre 2026",
    services: BASE,
    tech: ["HTML", "CSS", "JavaScript", "Vercel"],
    shots: 6,
    accent: "#6B21C8",
  },
  {
    slug: "leandro",
    name: "Leandro Sayago",
    url: "https://leandro-sayago.leandro-porfolio.workers.dev/",
    domain: "leandro-sayago.leandro-porfolio.workers.dev",
    type: "Portfolio",
    industry: "Búsqueda laboral",
    desc: "Portfolio profesional para una búsqueda laboral.",
    date: "Noviembre 2026",
    services: BASE,
    tech: ["HTML", "Tailwind CSS", "JavaScript", "Cloudflare"],
    shots: 5,
    accent: "#0EA5B7",
  },
  {
    slug: "rv",
    name: "RV Departamento",
    url: "https://rvdepartamento.vercel.app/",
    domain: "rvdepartamento.vercel.app",
    type: "Landing page",
    industry: "Alquiler temporario",
    desc: "Landing para el alquiler temporario de un departamento en Mar del Plata.",
    date: "Agosto 2026",
    services: [...BASE, MONITOR],
    tech: LOVABLE_STACK,
    shots: 6,
    accent: "#F97316",
  },
  {
    slug: "jz",
    name: "JZ Motomecánica",
    url: "https://jzmotomecanica.vercel.app/",
    domain: "jzmotomecanica.vercel.app",
    type: "Landing page",
    industry: "Taller de motos",
    desc: "Landing para un taller de motos de Mar del Plata.",
    date: "Agosto 2026",
    services: [...BASE, MONITOR],
    tech: LOVABLE_STACK,
    shots: 6,
    accent: "#E11D48",
  },
  {
    slug: "stele",
    name: "Encuadernación Stele",
    url: "https://encuadernacionstele-5ewz.vercel.app/",
    domain: "encuadernacionstele-5ewz.vercel.app",
    type: "Landing page",
    industry: "Encuadernación notarial",
    desc: "Landing para un estudio de encuadernación de protocolos notariales.",
    date: "Junio 2026",
    services: [...BASE, MONITOR],
    tech: LOVABLE_STACK,
    shots: 6,
    accent: "#1E3A8A",
  },
  {
    slug: "icb",
    name: "ICB Mar del Plata",
    url: "https://icbmardelplata.vercel.app/",
    domain: "icbmardelplata.vercel.app",
    type: "Sitio institucional",
    industry: "Iglesia",
    desc: "Sitio institucional para una iglesia de Mar del Plata.",
    date: "Octubre 2026",
    services: [...BASE, MONITOR],
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Vercel"],
    shots: 5,
    accent: "#F97316",
  },
];

export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);
