import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "es" | "en";

type Dict = Record<string, string>;

const es: Dict = {
  // Nav
  "nav.services": "Servicios",
  "nav.process": "Proceso",
  "nav.works": "Trabajos",
  "nav.faq": "FAQ",
  "nav.contact": "Contacto",
  "nav.cta": "Empezar proyecto",

  // Hero
  "hero.tagline": "Claridad digital para tu negocio.",
  "hero.subtitle": "Sitios web, Landing pages y e-Commerce para emprendedores y PyMEs. Nosotros nos ocupamos de la parte digital, para que crecer sea simple para vos.",
  "hero.primary": "Nuestros servicios",
  "hero.secondary": "Contactanos",
  "hero.whatsapp": "o escribinos por WhatsApp",

  // Services
  "services.label": "Servicios",
  "services.title": "Seis formas de iluminar tu presencia digital",
  "services.subtitle": "Elegí el servicio que mejor encaja con tu momento. Todos pensados para negocios reales que necesitan resultados claros.",
  "services.more": "Conocer más",
  "services.landing.title": "Landing Pages",
  "services.landing.desc": "Una página, un objetivo: que el visitante te escriba. Lista en días, no en semanas.",
  "services.catalog.title": "Catálogos digitales",
  "services.catalog.desc": "Tus productos siempre visibles, y en un solo lugar.",
  "services.institutional.title": "Sitios institucionales",
  "services.institutional.desc": "Pensado para instituciones y organizaciones que quieren ser encontradas, no solo existir online.",
  "services.portfolio.title": "Portfolios digitales",
  "services.portfolio.desc": "Tu trabajo, tu estilo, tu trayectoria: todo en un mismo lugar, listo para mostrar.",
  "services.ecommerce.title": "Ecommerce",
  "services.ecommerce.desc": "Tu tienda online lista para vender las 24hs, en la plataforma que mejor te quede.",
  "services.branding.title": "Branding y copywriting",
  "services.branding.desc": "Que tu marca se entienda en 3 segundos y se recuerde después.",

  // Nosotros
  "nav.about": "Nosotros",
  "about.label": "Nosotros",
  "about.statement": "Creamos la presencia digital que tu negocio necesita para crecer.",
  "team.label": "Equipo",
  "team.1.role": "Programador · Analista · Desarrollador Web",
  "team.1.bio": "Desarrollador web con más de 8 años de experiencia en análisis de datos y tecnología. Especializado en soluciones digitales con IA para pymes y emprendedores.",
  "team.1.photoAlt": "Retrato de Christian González",
  "team.2.role": "DISEÑADORA · COPYWRITER",
  "team.2.bio": "Especialista en identidad visual y comunicación estratégica. Ayuda a marcas a expresar su propuesta de valor con claridad y estilo.",
  "team.2.photoAlt": "Retrato de Ayelén González",
  "about.photoAlt": "Retrato de Christian González, fundador de Lumen Studio",
  "about.photoPlaceholder": "Foto de Christian",
  "about.bio": "Me llamo Christian González y creé Lumen Studio, un estudio digital enfocado en desarrollo web, e-commerce y branding. Trabajamos junto a emprendedores y negocios que buscan transformar sus ideas en una presencia digital profesional, funcional y pensada para generar resultados. Sabemos que tener un buen producto o servicio no siempre alcanza: si tu negocio no transmite confianza en internet, muchas oportunidades pueden perderse antes de que alguien llegue a contactarte.",
  "about.value.title": "Nuestra propuesta de valor",
  "about.value.intro": "En Lumen combinamos estrategia, diseño y tecnología para crear sitios web y experiencias digitales que no solo se ven bien, sino que cumplen un propósito.",
  "about.value.1.title": "Diseño",
  "about.value.1.desc": "Una identidad visual coherente.",
  "about.value.2.title": "Desarrollo",
  "about.value.2.desc": "Una experiencia rápida y funcional.",
  "about.value.3.title": "Estrategia",
  "about.value.3.desc": "Una web pensada para conseguir objetivos.",
  "about.how.title": "¿Cómo trabajamos?",
  "about.how.1.title": "Entendemos",
  "about.how.1.desc": "Conocemos tu negocio, tus objetivos y a quién querés llegar.",
  "about.how.2.title": "Diseñamos",
  "about.how.2.desc": "Convertimos esa información en una propuesta visual y estratégica.",
  "about.how.3.title": "Desarrollamos",
  "about.how.3.desc": "Construimos una experiencia rápida, responsive y funcional.",
  "about.how.4.title": "Lanzamos",
  "about.how.4.desc": "Publicamos tu proyecto y te acompañamos después de ponerlo online.",
  "about.cta.title": "¿Tenés una idea? Manos a la obra.",
  "about.cta.subtitle": "Contanos qué estás buscando y pensemos juntos la mejor forma de hacerla realidad.",
  "about.cta.button": "Empezar proyecto",

  // Portfolio
  "works.label": "Trabajos",
  "works.title": "Proyectos recientes",
  "works.subtitle": "Una muestra de trabajos hechos para negocios e instituciones de Mar del Plata y el país.",
  "works.view": "Ver proyecto",
  "works.more": "Ver más trabajos",
  "works.less": "Ver menos",
  "works.rv.tag": "Landing page — alquiler temporario",
  "works.rv.desc": "Sitio para alquiler temporario de un departamento en Mar del Plata, con galería de fotos, detalle de espacios y equipamiento, y reserva directa por WhatsApp.",
  "works.jz.tag": "Landing page",
  "works.jz.desc": "Sitio institucional para un taller de motos, con listado de servicios, marcas atendidas, galería de trabajos realizados y contacto para pedir turno.",
  "works.litz.tag": "Landing page — turnos online",
  "works.litz.desc": "Landing para barbería con servicios, galería de cortes, presentación del equipo, reseñas de clientes y reserva de turnos online.",
  "works.botbol.tag": "E-commerce",
  "works.botbol.desc": "Catálogo y tienda online de indumentaria femenina, con navegación por categorías y compra directa.",
  "works.stele.tag": "Landing page — servicios profesionales",
  "works.stele.desc": "Landing para un estudio de encuadernación fina de protocolos notariales, con estadísticas de trayectoria, proceso de trabajo detallado, galería y testimonios de escribanías clientes.",
  "works.icb.tag": "Sitio institucional",
  "works.icb.desc": "Sitio institucional para una iglesia de Mar del Plata, con horarios de reuniones, presentación de la comunidad, devocionales, ubicación y acceso a los servicios en YouTube.",
  "works.gaspar.tag": "Portfolio digital",
  "works.gaspar.desc": "Portfolio digital para un productor musical de Mar del Plata, con su música, servicios de producción y Auto-Tune en vivo, galería de fotos y contacto directo.",
  "works.candela.tag": "Landing page — estudio jurídico",
  "works.candela.desc": "Landing para una abogada penalista, con áreas de práctica, guardia de urgencias 24 hs, proceso de trabajo, preguntas frecuentes, versión en inglés y formulario de consulta directo a WhatsApp.",
  "works.leandro.tag": "Portfolio profesional",
  "works.leandro.desc": "Portfolio personal para conseguir trabajo en atención al público, comercio o depósito, con presentación, experiencia, habilidades, disponibilidad y contacto directo por WhatsApp.",
  "works.ayelen.tag": "Portfolio audiovisual",
  "works.ayelen.desc": "Portfolio para una diseñadora de imagen y sonido, con estética de sala de cine: reel de escenas, filmografía, recorrido, herramientas, CV descargable y dominio propio.",


  // FAQ
  "faq.label": "Preguntas frecuentes",
  "faq.title": "Lo que más nos preguntan",
  "faq.q1": "¿Cuánto cuesta un proyecto?",
  "faq.a1": "Una landing page cuesta USD 300, un portfolio profesional entre USD 150 y 200, un catálogo digital o una tienda en plataforma USD 250, un sitio institucional USD 600 y un e-commerce a medida USD 900. En la sección Servicios tenés el detalle de cada uno.",
  "faq.q2": "¿Cuánto tarda un proyecto?",
  "faq.a2": "Una landing page simple tarda entre 2 y 5 días, y un e-commerce entre 7 y 14 días aprox. Todo depende de la complejidad y el alcance que se quiera lograr — te damos un plazo concreto en el diagnóstico inicial.",
  "faq.q3": "¿Puedo combinar servicios? (ej. landing + catálogo)",
  "faq.a3": "Sí. De hecho la mayoría de los clientes combinan dos o tres servicios. Armamos un presupuesto integrado con descuento por combo.",
  "faq.q4": "¿Qué pasa después de que mi sitio está publicado?",
  "faq.a4": "Podés seguir usándolo tranquilo: te dejamos herramientas para que gestiones ciertos contenidos, y si preferís que nos encarguemos nosotros de futuros cambios, ofrecemos mantenimiento.",
  "faq.q5": "¿Cómo se comienza un proyecto?",
  "faq.a5": "Nos escribís por WhatsApp o el formulario contándonos qué necesitás. Coordinamos una charla para entender tu negocio y objetivos, y de ahí te armamos una propuesta con alcance y plazos concretos.",
  "faq.q6": "¿Cómo es la forma de pago?",
  "faq.a6": "Trabajamos con una seña del 50% para reservar el proyecto y el saldo restante contra entrega (o en cuotas según el alcance). Te lo detallamos junto con el presupuesto.",
  "faq.q7": "¿El dominio y el hosting quedan a mi nombre?",
  "faq.a7": "Sí. Tanto el dominio como el hosting quedan siempre a tu nombre — vos sos dueño de tu sitio, nosotros solo lo construimos y lo mantenemos si así lo elegís. Si nunca compraste un dominio o hosting, te asesoramos y te ayudamos a conseguirlo sin costo adicional.",
  "faq.q8": "¿Qué pasa si no tengo logo ni identidad de marca todavía?",
  "faq.a8": "No hay problema. Ofrecemos branding y copywriting como servicio, así que podemos armar tu identidad desde cero antes de construir el sitio.",
  "faq.q9": "¿Puedo pedir cambios durante el desarrollo?",
  "faq.a9": "Sí. En el diagnóstico definimos el alcance, pero siempre hay una instancia de revisión antes de la entrega final para ajustar lo que necesites. Después de la entrega, ofrecemos un servicio de mantenimiento mensual mínimo por si necesitás modificar algo.",

  // Final CTA
  "cta.title": "¿Empezamos tu proyecto?",
  "cta.subtitle": "Contanos qué necesitás y armamos juntos la mejor solución. Te respondemos en menos de 24 horas.",
  "cta.whatsapp": "Hablar por WhatsApp",
  "cta.write": "Escribir un mensaje",

  // Contact
  "contact.label": "Contacto",
  "contact.title": "Encendamos tu próximo proyecto",
  "contact.subtitle": "Contanos en qué estás pensando. Te respondemos en menos de 24 hs.",
  "contact.wa.title": "WhatsApp",
  "contact.wa.desc": "Respuesta rápida",
  "contact.ig.desc": "Detrás de escena y proyectos",
  "contact.mail.desc": "Para propuestas detalladas",
  "contact.form.name": "Nombre",
  "contact.form.email": "Email",
  "contact.form.phone": "Teléfono (opcional)",
  "contact.form.service": "¿Qué servicio te interesa?",
  "contact.form.serviceSelect": "Elegí un servicio…",
  "contact.form.serviceOther": "No estoy seguro / combinar varios",
  "contact.form.message": "Mensaje",
  "contact.form.privacy": "Tus datos se usan solo para responder tu consulta.",
  "contact.form.submit": "Enviar mensaje",
  "contact.form.err.name": "Contanos tu nombre.",
  "contact.form.err.email": "Ingresá un email válido.",
  "contact.form.err.service": "Elegí un servicio.",
  "contact.form.err.message": "Mensaje muy corto (mínimo 10 caracteres).",
  "contact.sent.title": "¡Gracias!",
  "contact.sent.desc": "Recibimos tu mensaje. Te respondemos en menos de 24 horas.",

  // Footer
  "footer.tagline": "Estudio digital en Mar del Plata. Soluciones claras para hacer crecer tu negocio online.",
  "footer.nav": "Navegación",
  "footer.contact": "Contacto",
  "footer.follow": "Seguinos",
  "footer.location": "Mar del Plata, Argentina",
  "footer.copyright": "Lumen Estudio · Mar del Plata, Argentina",

  // ---- v2 redesign ----
  "hero.v2.badge": "Estudio digital · Mar del Plata",
  "hero.v2.pre": "Claridad",
  "hero.v2.accent": "digital",
  "hero.v2.post": "para tu negocio.",
  "hero.v2.wa": "Escribinos por WhatsApp",
  "hero.v2.clients": "Negocios que ya confían en Lumen",
  "inc.label": "Incluido en todos los servicios",
  "inc.title": "Cada web que hacemos viene con todo esto.",
  "inc.code.title": "Código a medida",
  "inc.code.desc": "Desarrollamos con tecnología moderna y herramientas de IA para entregar en días, no en semanas.",
  "inc.panel.title": "Paneles y estadísticas",
  "inc.panel.desc": "En catálogos, sitios institucionales y tiendas administrás productos y contenidos, y ves cuánta gente entra.",
  "inc.panel.visits": "Visitas del mes",
  "inc.panel.orders": "Pedidos por WhatsApp",
  "inc.wa.title": "WhatsApp integrado",
  "inc.wa.desc": "Consultas y pedidos te llegan armados, listos para responder.",
  "inc.stack": "Tecnología que usamos",
  "services.v2.title": "Elegí el servicio que tu negocio necesita.",
  "services.v2.subtitle": "Precios claros y lo más importante de cada uno a la vista. Si querés el detalle completo, abrilo.",
  "services.v2.expand": "Ver todo lo que incluye",
  "services.v2.collapse": "Ver menos",
  "services.v2.cta": "Consultar",
  "services.v2.wa": "¡Hola Lumen! Quiero info sobre el servicio: ",
  "services.v2.payment": "Forma de pago: 50% al iniciar y 50% al entregar.",
  "services.v2.combo": "¿Necesitás combinar servicios? Armamos un presupuesto integrado.",
  "process.label": "Proceso",
  "process.hint": "Seguí bajando →",
  "team.linkedin": "LinkedIn",
  "team.portfolio": "Portfolio",
  "works.v2.visit": "Ver caso",

  // Floating
  "float.wa": "Chatear por WhatsApp",
};

const en: Dict = {
  "nav.services": "Services",
  "nav.process": "Process",
  "nav.works": "Work",
  "nav.faq": "FAQ",
  "nav.contact": "Contact",
  "nav.cta": "Start a project",

  "hero.tagline": "Digital clarity for your business.",
  "hero.subtitle": "Websites, landing pages and e-commerce for founders and small businesses. We handle the digital side, so growing is simple for you.",
  "hero.primary": "Our services",
  "hero.secondary": "Contact us",
  "hero.whatsapp": "or message us on WhatsApp",

  "services.label": "Services",
  "services.title": "Six ways to light up your digital presence",
  "services.subtitle": "Pick the service that fits your moment. All designed for real businesses that need clear results.",
  "services.more": "Learn more",
  "services.landing.title": "Landing Pages",
  "services.landing.desc": "One page, one goal: getting the visitor to reach out. Ready in days, not weeks.",
  "services.catalog.title": "Digital catalogs",
  "services.catalog.desc": "Your products always visible, all in one place.",
  "services.institutional.title": "Institutional sites",
  "services.institutional.desc": "Built for institutions and organizations that want to be found, not just exist online.",
  "services.portfolio.title": "Digital portfolios",
  "services.portfolio.desc": "Your work, your style, your track record: all in one place, ready to show.",
  "services.ecommerce.title": "Ecommerce",
  "services.ecommerce.desc": "Your online store ready to sell 24/7, on the platform that fits you best.",
  "services.branding.title": "Branding & copywriting",
  "services.branding.desc": "So your brand is understood in 3 seconds and remembered afterwards.",

  "nav.about": "About",
  "about.label": "About us",
  "about.statement": "We create the digital presence your business needs to grow.",
  "team.label": "Team",
  "team.1.role": "Programmer · Analyst · Web Developer",
  "team.1.bio": "Web developer with over 8 years of experience in data analysis and technology. Specialized in AI-powered digital solutions for SMEs and entrepreneurs.",
  "team.1.photoAlt": "Portrait of Christian González",
  "team.2.role": "Copywriter · Designer",
  "team.2.bio": "Specialist in visual identity and strategic communication. She helps brands express their value proposition with clarity and style.",
  "team.2.photoAlt": "Portrait of Ayelén González",
  "about.photoAlt": "Portrait of Christian González, founder of Lumen Studio",
  "about.photoPlaceholder": "Christian's photo",
  "about.bio": "My name is Christian González and I founded Lumen Studio, a digital studio focused on web development, e-commerce and branding. We work alongside founders and businesses looking to turn their ideas into a professional, functional digital presence built to deliver results. We know a great product or service isn't always enough: if your business doesn't feel trustworthy online, many opportunities can be lost before anyone gets in touch.",
  "about.value.title": "Our value proposition",
  "about.value.intro": "At Lumen we combine strategy, design and technology to create websites and digital experiences that don't just look good — they serve a purpose.",
  "about.value.1.title": "Design",
  "about.value.1.desc": "A coherent visual identity.",
  "about.value.2.title": "Development",
  "about.value.2.desc": "A fast, functional experience.",
  "about.value.3.title": "Strategy",
  "about.value.3.desc": "A website built to reach your goals.",
  "about.how.title": "How we work",
  "about.how.1.title": "We listen",
  "about.how.1.desc": "We get to know your business, your goals and who you want to reach.",
  "about.how.2.title": "We design",
  "about.how.2.desc": "We turn that information into a visual and strategic proposal.",
  "about.how.3.title": "We build",
  "about.how.3.desc": "We build a fast, responsive and functional experience.",
  "about.how.4.title": "We launch",
  "about.how.4.desc": "We publish your project and stay with you after it goes live.",
  "about.cta.title": "Got an idea? Let's get to work.",
  "about.cta.subtitle": "Tell us what you're looking for and let's figure out the best way to make it happen together.",
  "about.cta.button": "Start a project",

  "works.label": "Work",
  "works.title": "Recent projects",
  "works.subtitle": "A sample of work done for businesses and institutions in Mar del Plata and across the country.",
  "works.view": "View project",
  "works.more": "See more projects",
  "works.less": "See less",
  "works.rv.tag": "Landing page — short-term rental",
  "works.rv.desc": "Site for a short-term rental apartment in Mar del Plata, with a photo gallery, room and amenities detail, and direct booking via WhatsApp.",
  "works.jz.tag": "Institutional site",
  "works.jz.desc": "Institutional site for a motorcycle workshop, with a service list, brands serviced, a gallery of completed work and contact to book an appointment.",
  "works.litz.tag": "Landing page — online booking",
  "works.litz.desc": "Landing page for a barbershop with services, a haircut gallery, team presentation, client reviews and online appointment booking.",
  "works.botbol.tag": "E-commerce",
  "works.botbol.desc": "Catalog and online store for women's clothing, with category navigation and direct checkout.",
  "works.stele.tag": "Landing page — professional services",
  "works.stele.desc": "Landing page for a fine bookbinding studio specialized in notarial protocols, with track-record stats, a detailed process, gallery and testimonials from client notary offices.",
  "works.icb.tag": "Institutional site",
  "works.icb.desc": "Institutional site for a church in Mar del Plata, with meeting times, a presentation of the community, devotionals, location and access to services on YouTube.",
  "works.gaspar.tag": "Digital portfolio",
  "works.gaspar.desc": "Digital portfolio for a music producer in Mar del Plata, with his music, production and live Auto-Tune services, a photo gallery and direct contact.",
  "works.candela.tag": "Landing page — law practice",
  "works.candela.desc": "Landing page for a criminal defense lawyer, with practice areas, 24/7 emergency line, work process, FAQ, an English version and a consultation form that goes straight to WhatsApp.",
  "works.leandro.tag": "Professional portfolio",
  "works.leandro.desc": "Personal portfolio to land a job in customer service, retail or warehouse work, with an intro, experience, skills, availability and direct WhatsApp contact.",
  "works.ayelen.tag": "Audiovisual portfolio",
  "works.ayelen.desc": "Portfolio for an image and sound designer with a cinema-room look: scene reel, filmography, career path, tools, downloadable CV and her own domain.",


  "faq.label": "Frequently asked questions",
  "faq.title": "The things people ask us most",
  "faq.q1": "How much does a project cost?",
  "faq.a1": "A landing page costs USD 300, a professional portfolio USD 150 to 200, a digital catalog or a platform store USD 250, a corporate website USD 600 and a custom e-commerce USD 900. The Services section has the full detail for each one.",
  "faq.q2": "How long does a project take?",
  "faq.a2": "A simple landing page takes 2 to 5 days, and an e-commerce 7 to 14 days approx. It all depends on complexity and scope — we give you a concrete timeline in the initial discovery.",
  "faq.q3": "Can I combine services? (e.g. landing + catalog)",
  "faq.a3": "Yes. In fact most clients combine two or three services. We put together an integrated quote with a bundle discount.",
  "faq.q4": "What happens after my site is live?",
  "faq.a4": "You can keep using it with peace of mind: we leave you tools to manage certain content, and if you'd rather we handle future changes, we offer maintenance.",
  "faq.q5": "How does a project start?",
  "faq.a5": "You message us on WhatsApp or through the form telling us what you need. We set up a call to understand your business and goals, and from there we build a proposal with clear scope and timelines.",
  "faq.q6": "How does payment work?",
  "faq.a6": "We take a 50% deposit to reserve the project and the balance on delivery (or in instalments depending on scope). We detail it along with the quote.",
  "faq.q7": "Are the domain and hosting in my name?",
  "faq.a7": "Yes. Both the domain and hosting are always in your name — you own your site, we just build it and maintain it if you choose so. If you've never bought a domain or hosting, we advise you and help you get it at no extra cost.",
  "faq.q8": "What if I don't have a logo or brand identity yet?",
  "faq.a8": "No problem. We offer branding and copywriting as a service, so we can build your identity from scratch before building the site.",
  "faq.q9": "Can I request changes during development?",
  "faq.a9": "Yes. We define scope during discovery, but there's always a review round before final delivery to adjust whatever you need. After delivery, we offer a minimal monthly maintenance service in case you need changes.",

  "cta.title": "Shall we start your project?",
  "cta.subtitle": "Tell us what you need and we'll build the best solution together. We reply within 24 hours.",
  "cta.whatsapp": "Chat on WhatsApp",
  "cta.write": "Write a message",

  "contact.label": "Contact",
  "contact.title": "Let's spark your next project",
  "contact.subtitle": "Tell us what you're thinking. We reply within 24 hours.",
  "contact.wa.title": "WhatsApp",
  "contact.wa.desc": "Quick reply",
  "contact.ig.desc": "Behind the scenes and projects",
  "contact.mail.desc": "For detailed proposals",
  "contact.form.name": "Name",
  "contact.form.email": "Email",
  "contact.form.phone": "Phone (optional)",
  "contact.form.service": "Which service are you interested in?",
  "contact.form.serviceSelect": "Pick a service…",
  "contact.form.serviceOther": "Not sure / combine several",
  "contact.form.message": "Message",
  "contact.form.privacy": "Your data is only used to reply to your inquiry.",
  "contact.form.submit": "Send message",
  "contact.form.err.name": "Tell us your name.",
  "contact.form.err.email": "Enter a valid email.",
  "contact.form.err.service": "Pick a service.",
  "contact.form.err.message": "Message too short (minimum 10 characters).",
  "contact.sent.title": "Thank you!",
  "contact.sent.desc": "We received your message. We'll reply within 24 hours.",

  "footer.tagline": "Digital studio in Mar del Plata. Clear solutions to grow your business online.",
  "footer.nav": "Navigation",
  "footer.contact": "Contact",
  "footer.follow": "Follow us",
  "footer.location": "Mar del Plata, Argentina",
  "footer.copyright": "Lumen Estudio · Mar del Plata, Argentina",

  // ---- v2 redesign ----
  "hero.v2.badge": "Digital studio · Mar del Plata",
  "hero.v2.pre": "",
  "hero.v2.accent": "Digital",
  "hero.v2.post": "clarity for your business.",
  "hero.v2.wa": "Message us on WhatsApp",
  "hero.v2.clients": "Businesses that already trust Lumen",
  "inc.label": "Included in every service",
  "inc.title": "Every website we build comes with all this.",
  "inc.code.title": "Custom code",
  "inc.code.desc": "We build with modern technology and AI tools to deliver in days, not weeks.",
  "inc.panel.title": "Panels and analytics",
  "inc.panel.desc": "In catalogs, corporate sites and stores you manage products and content, and see how many people visit.",
  "inc.panel.visits": "Visits this month",
  "inc.panel.orders": "WhatsApp orders",
  "inc.wa.title": "WhatsApp built in",
  "inc.wa.desc": "Inquiries and orders reach you ready to answer.",
  "inc.stack": "Our stack",
  "services.v2.title": "Pick the service your business needs.",
  "services.v2.subtitle": "Clear prices and the essentials of each one up front. Open any card for the full detail.",
  "services.v2.expand": "See everything included",
  "services.v2.collapse": "Show less",
  "services.v2.cta": "Ask about it",
  "services.v2.wa": "Hi Lumen! I'd like info about: ",
  "services.v2.payment": "Payment: 50% to start and 50% on delivery.",
  "services.v2.combo": "Need to combine services? We put together a single quote.",
  "process.label": "Process",
  "process.hint": "Keep scrolling →",
  "team.linkedin": "LinkedIn",
  "team.portfolio": "Portfolio",
  "works.v2.visit": "View case",

  "float.wa": "Chat on WhatsApp",
};

const dicts: Record<Lang, Dict> = { es, en };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string };

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("lumen.lang");
      if (stored === "en" || stored === "es") setLangState(stored);
    } catch {
      /* ignore */
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("lumen.lang", l);
    } catch {
      /* ignore */
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = l;
    }
  };

  const t = (k: string) => dicts[lang][k] ?? dicts.es[k] ?? k;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
  );
}

export function useI18n(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    // Fallback for components rendered outside provider (SSR safety)
    return { lang: "es", setLang: () => {}, t: (k) => dicts.es[k] ?? k };
  }
  return ctx;
}
