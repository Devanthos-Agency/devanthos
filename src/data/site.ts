// Devanthos redesign — shared content + icon paths (used by Astro components and client scripts).
import type { Lang } from '@/i18n';

/* ------------------------------------------------------------------ icons (lucide-style) */
export const ICONS = {
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    layout: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
    msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
    spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4"/><path d="M21 5h-4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    cal: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    wa: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.2 8.6c0 3.4 2.8 6.2 6.2 6.2l.9-1.6-2-1-1 1c-1-.4-2.1-1.5-2.5-2.5l1-1-1-2z"/>',
    ig: '<rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    flow: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    trend: '<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
} as const;
export type IconName = keyof typeof ICONS;

export const ic = (n: IconName, cls = '') =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

export const LOGO_D = [
    'm203 350 44-1c1 0 3 0 5-2l83-86c3-3 3-7 0-10l-83-86-4-2h-47c-7 2-8 10-4 15l77 78-77 77c-4 7-2 15 6 17Z',
    'M460 147A229 229 0 0 0 265 40H34c-7 0-12 6-12 13v55c0 7 5 12 12 12h13c7 0 13 6 13 12v15c0 2 1 3 3 3h66c2 0 4-1 4-3v-15c0-6 5-12 12-12h123a140 140 0 0 1 120 66c12 21 18 44 18 70s-6 49-18 70-29 37-50 48c-20 12-44 18-70 18l-123-1c-7 0-12-5-12-12V166c0-1-2-3-4-3H63c-2 0-3 1-3 3v213c0 6-6 12-13 12H34c-7 0-12 5-12 12v56c0 7 5 13 12 13h232a229 229 0 0 0 194-106c20-33 30-70 30-110s-10-77-30-109ZM107 386c0 2-2 4-4 4H90c-2 0-3-2-3-4V216c0-2 1-3 3-3h13c2 0 4 1 4 3v170Z',
];

/* ------------------------------------------------------------------ content (per locale, see src/i18n.ts) */
export const WA: Record<Lang, string> = {
    es: 'https://wa.me/5492646629632?text=Hola%2C%20quiero%20hablar%20sobre%20un%20proyecto',
    en: 'https://wa.me/5492646629632?text=Hi%2C%20I%27d%20like%20to%20talk%20about%20a%20project',
    pt: 'https://wa.me/5492646629632?text=Ol%C3%A1%2C%20quero%20falar%20sobre%20um%20projeto',
};

export interface Project { slug: string; name: string; url: string; cat: string; ind: string; loc: string; c: string; desc: string }

// ponytail: screenshot lives at /images/projects/<slug>.avif (1600px wide).
const PROJECT_BASE: Pick<Project, 'slug' | 'name' | 'url' | 'c'>[] = [
    { slug: 'devi-one', name: 'Devi One', url: 'https://one.devanthos.com/', c: '#dfe2f2' },
    { slug: 'puerto-velero', name: 'Puerto Velero', url: 'https://puerto-velero.vercel.app/', c: '#dcebee' },
    { slug: 'terra-diaguita', name: 'Terra Diaguita', url: 'https://www.terradiaguitaspa.cl/', c: '#efe2dc' },
    { slug: 'matcon', name: 'Matcon', url: 'https://matcom-eta.vercel.app/', c: '#dfe4f3' },
    { slug: 'rehabkine', name: 'Rehabkine', url: 'https://rehabkine.vercel.app/', c: '#dcecea' },
    { slug: 'altos-de-monardez', name: 'Altos de Monardez', url: 'https://altos-monardez.vercel.app/', c: '#e9e4da' },
    { slug: 'sabor-y-encanto', name: 'Sabor y Encanto', url: 'https://www.restaurantsaboryencanto.cl/', c: '#efe0e0' },
    { slug: 'dominga-dominguez', name: 'Dominga Domínguez', url: 'https://www.domingadominguez.cl/', c: '#f0e6dc' },
    { slug: 'el-rinconcito', name: 'El Rinconcito', url: 'https://el-rinconcito.vercel.app/', c: '#e6eedb' },
    { slug: 'patagonia-valley', name: 'Patagonia Valley', url: 'https://patagonia-cl.vercel.app/', c: '#dfe9e3' },
    { slug: 'proviser', name: 'Proviser', url: 'https://www.proviser-chile.cl/', c: '#e3e5ea' },
    { slug: 'destape-ls', name: 'Destape La Serena', url: 'https://destapes-la-serena-ten.vercel.app/', c: '#e2e9ee' },
    { slug: 'tierras-blancas', name: 'Instituto de Tierras Blancas', url: 'https://colegio-chile.vercel.app/', c: '#e6e2ee' },
    { slug: 'jireh-english', name: 'Jireh English Academy', url: 'https://jireh-english.vercel.app/', c: '#e1e6f4' },
    { slug: 'capital-ahorro', name: 'Capital Ahorro', url: 'https://capital-ahorro.vercel.app/', c: '#f2e6df' },
    { slug: 'fishy-air', name: 'Fishy Air', url: 'https://fishy-air.vercel.app/', c: '#dcebe6' },
    { slug: 'trenza', name: 'Trenza Comunicaciones', url: 'https://trenza-landing.vercel.app/', c: '#efe0e4' },
    { slug: 'studio-19', name: 'Estudio 19', url: 'https://studio-19.vercel.app/', c: '#e6e4e0' },
    { slug: 'pichirika', name: 'PichiriKa', url: 'https://www.pichirika.com/', c: '#ebf0dc' },
    { slug: 'book-me-up', name: 'BookMeUp', url: 'https://book-me-up-sigma.vercel.app/', c: '#e2e3f0' },
    { slug: 'portal-clientes', name: 'Portal de Clientes', url: 'https://customer-portal-ten-gray.vercel.app/dashboard', c: '#ebe5e0' },
    { slug: 'devi-chatbot', name: 'Devi Chat', url: 'https://devi-chatbot.vercel.app/', c: '#e4e0ec' },
];
// [cat, ind, loc, desc], same order as PROJECT_BASE
const PROJECT_TEXT: Record<Lang, [string, string, string, string][]> = {
    es: [
        ['Plataformas y SaaS', 'Asistentes con IA', '—', 'Plataforma propia de Devanthos para crear asistentes con IA que atienden clientes por WhatsApp, Telegram y la web desde una sola bandeja.'],
        ['Comercio y marcas', 'Proyecto inmobiliario', 'Coquimbo, Chile', 'Sitio para un proyecto inmobiliario frente al mar, con departamentos y sitios urbanizados junto a marina, golf y naturaleza.'],
        ['Turismo y eventos', 'Hotel boutique y spa', 'La Serena, Chile', 'Sitio web para un hotel boutique y spa en una casona colonial restaurada, pensado para mostrar sus espacios y recibir reservas.'],
        ['Industria y servicios', 'Empresa constructora', 'La Serena, Chile', 'Sitio para una empresa constructora con una identidad inspirada en planos técnicos, enfocado en sus proyectos y servicios.'],
        ['Salud y bienestar', 'Centro de kinesiología', 'La Serena, Chile', 'Sitio web para un centro de kinesiología que presenta sus tratamientos y facilita agendar una evaluación.'],
        ['Turismo y eventos', 'Centro de eventos', 'La Serena, Chile', 'Sitio web para un centro de eventos en La Serena: presenta sus espacios y facilita que nuevos clientes consulten por su fecha.'],
        ['Gastronomía', 'Restaurante peruano', 'La Serena, Chile', 'Presencia digital para un restaurante de comida típica peruana, con su propuesta y su carta al alcance de cualquier dispositivo.'],
        ['Gastronomía', 'Restaurante', 'Coquimbo, Chile', 'Sitio para un restaurante de cocina de mar y tierra en Coquimbo, con su carta, tragos y terraza con vista a la caleta.'],
        ['Turismo y eventos', 'Quincho, piscina y tinaja', 'La Serena, Chile', 'Sitio web para un espacio privado con quincho, piscina y tinaja, pensado para mostrar la experiencia y recibir reservas.'],
        ['Turismo y eventos', 'Turismo de naturaleza', 'Patagonia, Chile', 'Sitio para un santuario natural en la Patagonia chilena, con foco en el entorno, su ubicación y las consultas de visitantes.'],
        ['Industria y servicios', 'Abastecimiento industrial', 'La Serena, Chile', 'Presencia digital para una empresa de abastecimiento industrial y minero, orientada a clientes que necesitan cotizar rápido.'],
        ['Industria y servicios', 'Gasfitería y destapes', 'La Serena, Chile', 'Sitio web para un servicio de gasfitería y destape de alcantarillados disponible 24/7 en La Serena y Coquimbo.'],
        ['Educación', 'Educación de adultos', 'Coquimbo, Chile', 'Sitio para un instituto de educación gratuita para jóvenes y adultos, con información de matrícula y postulación en línea.'],
        ['Educación', 'Academia de inglés', 'La Serena, Chile', 'Sitio para una academia de inglés que comunica sus programas con claridad y acerca a futuros alumnos.'],
        ['Comercio y marcas', 'Planes de ahorro', '—', 'Landing para un sistema de ahorro sin intereses que explica cómo funcionan sus planes para vehículos y artículos del hogar.'],
        ['Comercio y marcas', 'Aromatizantes', 'Chile', 'Sitio para una marca de aromatizantes inspirada en la pesca deportiva y la naturaleza.'],
        ['Comercio y marcas', 'Agencia de comunicaciones', '—', 'Landing con una propuesta visual audaz para una agencia de marketing digital y comunicaciones.'],
        ['Comercio y marcas', 'Estudio de música', '—', 'Sitio para un estudio de grabación con una estética oscura y un reproductor de audio integrado.'],
        ['Plataformas y SaaS', 'Adopción de mascotas', 'San Juan, Argentina', 'Portal para la adopción y el cuidado de animales, con mascotas perdidas, veterinarias cercanas y denuncias.'],
        ['Plataformas y SaaS', 'Gestión de reservas', '—', 'Plataforma para que profesionales y empresas gestionen sus reservas y citas desde un solo lugar.'],
        ['Plataformas y SaaS', 'Portal de clientes', '—', 'Plantilla de portal de clientes con pedidos, facturación, soporte y documentos en un panel claro.'],
        ['Plataformas y SaaS', 'Chatbot con IA', '—', 'Interfaz de chat con IA con búsqueda web y sugerencias, base de los asistentes conversacionales de Devanthos.'],
    ],
    en: [
        ['Platforms & SaaS', 'AI assistants', '—', "Devanthos' own platform for building AI assistants that serve customers on WhatsApp, Telegram and the web from a single inbox."],
        ['Commerce & brands', 'Real estate development', 'Coquimbo, Chile', 'Website for a beachfront real estate development with apartments and lots next to a marina, golf course and nature.'],
        ['Tourism & events', 'Boutique hotel and spa', 'La Serena, Chile', 'Website for a boutique hotel and spa in a restored colonial house, built to show off its spaces and receive bookings.'],
        ['Industry & services', 'Construction company', 'La Serena, Chile', 'Website for a construction company with a blueprint-inspired identity, focused on its projects and services.'],
        ['Health & wellness', 'Physiotherapy center', 'La Serena, Chile', 'Website for a physiotherapy center that presents its treatments and makes it easy to book an assessment.'],
        ['Tourism & events', 'Event venue', 'La Serena, Chile', 'Website for an event venue in La Serena: it showcases its spaces and makes it easy for new clients to ask about their date.'],
        ['Food & dining', 'Peruvian restaurant', 'La Serena, Chile', 'Digital presence for a traditional Peruvian restaurant, putting its concept and menu within reach of any device.'],
        ['Food & dining', 'Restaurant', 'Coquimbo, Chile', 'Website for a surf-and-turf restaurant in Coquimbo, with its menu, drinks and a terrace overlooking the fishing cove.'],
        ['Tourism & events', 'BBQ area, pool and hot tub', 'La Serena, Chile', 'Website for a private venue with BBQ area, pool and hot tub, built to show off the experience and receive bookings.'],
        ['Tourism & events', 'Nature tourism', 'Patagonia, Chile', 'Website for a nature sanctuary in Chilean Patagonia, focused on its surroundings, location and visitor inquiries.'],
        ['Industry & services', 'Industrial supply', 'La Serena, Chile', 'Digital presence for an industrial and mining supply company, aimed at clients who need a fast quote.'],
        ['Industry & services', 'Plumbing and drain cleaning', 'La Serena, Chile', 'Website for a 24/7 plumbing and drain cleaning service in La Serena and Coquimbo.'],
        ['Education', 'Adult education', 'Coquimbo, Chile', 'Website for a free education institute for young people and adults, with enrollment information and online applications.'],
        ['Education', 'English academy', 'La Serena, Chile', 'Website for an English academy that communicates its programs clearly and brings in future students.'],
        ['Commerce & brands', 'Savings plans', '—', 'Landing page for an interest-free savings system that explains how its plans for vehicles and home goods work.'],
        ['Commerce & brands', 'Air fresheners', 'Chile', 'Website for an air freshener brand inspired by sport fishing and nature.'],
        ['Commerce & brands', 'Communications agency', '—', 'Landing page with a bold visual concept for a digital marketing and communications agency.'],
        ['Commerce & brands', 'Music studio', '—', 'Website for a recording studio with a dark aesthetic and a built-in audio player.'],
        ['Platforms & SaaS', 'Pet adoption', 'San Juan, Argentina', 'Portal for pet adoption and care, with lost pets, nearby vets and abuse reports.'],
        ['Platforms & SaaS', 'Booking management', '—', 'Platform for professionals and businesses to manage their bookings and appointments in one place.'],
        ['Platforms & SaaS', 'Customer portal', '—', 'Customer portal template with orders, billing, support and documents in a clear dashboard.'],
        ['Platforms & SaaS', 'AI chatbot', '—', "AI chat interface with web search and suggestions, the foundation of Devanthos' conversational assistants."],
    ],
    pt: [
        ['Plataformas e SaaS', 'Assistentes com IA', '—', 'Plataforma própria da Devanthos para criar assistentes com IA que atendem clientes pelo WhatsApp, Telegram e web a partir de uma única caixa de entrada.'],
        ['Comércio e marcas', 'Empreendimento imobiliário', 'Coquimbo, Chile', 'Site para um empreendimento imobiliário à beira-mar, com apartamentos e lotes junto a marina, golfe e natureza.'],
        ['Turismo e eventos', 'Hotel boutique e spa', 'La Serena, Chile', 'Site para um hotel boutique e spa em um casarão colonial restaurado, pensado para mostrar seus ambientes e receber reservas.'],
        ['Indústria e serviços', 'Construtora', 'La Serena, Chile', 'Site para uma construtora com identidade inspirada em plantas técnicas, focado em seus projetos e serviços.'],
        ['Saúde e bem-estar', 'Centro de fisioterapia', 'La Serena, Chile', 'Site para um centro de fisioterapia que apresenta seus tratamentos e facilita agendar uma avaliação.'],
        ['Turismo e eventos', 'Espaço de eventos', 'La Serena, Chile', 'Site para um espaço de eventos em La Serena: apresenta seus ambientes e facilita que novos clientes consultem a disponibilidade da data.'],
        ['Gastronomia', 'Restaurante peruano', 'La Serena, Chile', 'Presença digital para um restaurante de comida típica peruana, com sua proposta e seu cardápio ao alcance de qualquer dispositivo.'],
        ['Gastronomia', 'Restaurante', 'Coquimbo, Chile', 'Site para um restaurante de frutos do mar e carnes em Coquimbo, com cardápio, drinks e terraço com vista para a enseada.'],
        ['Turismo e eventos', 'Churrasqueira, piscina e ofurô', 'La Serena, Chile', 'Site para um espaço privado com churrasqueira, piscina e ofurô, pensado para mostrar a experiência e receber reservas.'],
        ['Turismo e eventos', 'Turismo de natureza', 'Patagônia, Chile', 'Site para um santuário natural na Patagônia chilena, com foco no entorno, na localização e nas consultas de visitantes.'],
        ['Indústria e serviços', 'Abastecimento industrial', 'La Serena, Chile', 'Presença digital para uma empresa de abastecimento industrial e de mineração, voltada a clientes que precisam de orçamento rápido.'],
        ['Indústria e serviços', 'Encanamento e desentupimento', 'La Serena, Chile', 'Site para um serviço de encanamento e desentupimento disponível 24/7 em La Serena e Coquimbo.'],
        ['Educação', 'Educação de jovens e adultos', 'Coquimbo, Chile', 'Site para um instituto de educação gratuita para jovens e adultos, com informações de matrícula e inscrição online.'],
        ['Educação', 'Escola de inglês', 'La Serena, Chile', 'Site para uma escola de inglês que comunica seus programas com clareza e aproxima futuros alunos.'],
        ['Comércio e marcas', 'Planos de poupança', '—', 'Landing page para um sistema de poupança sem juros que explica como funcionam seus planos para veículos e itens para o lar.'],
        ['Comércio e marcas', 'Aromatizantes', 'Chile', 'Site para uma marca de aromatizantes inspirada na pesca esportiva e na natureza.'],
        ['Comércio e marcas', 'Agência de comunicação', '—', 'Landing page com uma proposta visual ousada para uma agência de marketing digital e comunicação.'],
        ['Comércio e marcas', 'Estúdio de música', '—', 'Site para um estúdio de gravação com estética escura e player de áudio integrado.'],
        ['Plataformas e SaaS', 'Adoção de animais', 'San Juan, Argentina', 'Portal para adoção e cuidado de animais, com pets perdidos, veterinárias próximas e denúncias.'],
        ['Plataformas e SaaS', 'Gestão de reservas', '—', 'Plataforma para profissionais e empresas gerenciarem reservas e agendamentos em um só lugar.'],
        ['Plataformas e SaaS', 'Portal de clientes', '—', 'Template de portal de clientes com pedidos, faturamento, suporte e documentos em um painel claro.'],
        ['Plataformas e SaaS', 'Chatbot com IA', '—', 'Interface de chat com IA com busca na web e sugestões, base dos assistentes conversacionais da Devanthos.'],
    ],
};
export const PROJECTS = Object.fromEntries(
    (['es', 'en', 'pt'] as const).map((lang) => [lang, PROJECT_BASE.map((p, i) => { const [cat, ind, loc, desc] = PROJECT_TEXT[lang][i]; return { ...p, cat, ind, loc, desc }; })])
) as Record<Lang, Project[]>;
export const SERVICES: Record<Lang, string> = { es: 'Diseño y desarrollo web', en: 'Web design and development', pt: 'Design e desenvolvimento web' };
export const projectImg = (p: Project) => `/images/projects/${p.slug}.avif`;

export const FAQ_HOME: Record<Lang, [string, string][]> = {
    es: [
        ['¿Qué tipo de sitios web desarrollan?', 'Sitios corporativos, landing pages, tiendas online y aplicaciones web. Cada proyecto se diseña a medida según lo que necesita tu negocio: desde mostrar tus servicios con claridad hasta vender online o gestionar procesos internos.'],
        ['¿Pueden desarrollar software a medida?', 'Sí. Desarrollamos sistemas de gestión, paneles administrativos, plataformas SaaS e integraciones entre herramientas. Empezamos entendiendo tu operación para construir solo lo que realmente aporta valor.'],
        ['¿Cómo funciona un chatbot con inteligencia artificial?', 'El asistente se entrena con la información de tu negocio —servicios, preguntas frecuentes, políticas— y responde en lenguaje natural. Puede consultar tus sistemas, registrar datos y derivar a una persona cuando la conversación lo requiere.'],
        ['¿Se puede integrar un chatbot con WhatsApp?', 'Sí. Podemos conectar el asistente a WhatsApp Business mediante la API oficial, además de tu sitio web y otros canales. Te acompañamos en los requisitos de configuración de cada plataforma.'],
        ['¿Cuánto tiempo tarda un proyecto?', 'Depende del alcance. Un sitio institucional suele resolverse en pocas semanas y un sistema a medida requiere más tiempo. Después de la etapa de descubrimiento te compartimos un plan con etapas y plazos estimados.'],
        ['¿Ofrecen mantenimiento y soporte?', 'Sí. Ofrecemos planes de mantenimiento, mejoras continuas y soporte técnico para que tu solución siga funcionando bien y evolucione con tu negocio.'],
        ['¿Trabajan con empresas de otros países?', 'Sí. Trabajamos de forma remota con equipos de distintos países de Latinoamérica, con reuniones online y comunicación fluida durante todo el proyecto.'],
    ],
    en: [
        ['What kind of websites do you build?', 'Corporate sites, landing pages, online stores and web applications. Every project is custom-designed around what your business needs: from presenting your services clearly to selling online or running internal processes.'],
        ['Can you build custom software?', 'Yes. We build management systems, admin dashboards, SaaS platforms and integrations between tools. We start by understanding your operation so we only build what truly adds value.'],
        ['How does an AI chatbot work?', 'The assistant is trained on your business information —services, FAQs, policies— and replies in natural language. It can query your systems, record data and hand off to a person when the conversation calls for it.'],
        ['Can a chatbot be integrated with WhatsApp?', 'Yes. We can connect the assistant to WhatsApp Business through the official API, as well as to your website and other channels. We guide you through each platform’s setup requirements.'],
        ['How long does a project take?', 'It depends on the scope. A company website usually takes a few weeks, while a custom system takes longer. After the discovery stage we share a plan with stages and estimated timelines.'],
        ['Do you offer maintenance and support?', 'Yes. We offer maintenance plans, continuous improvements and technical support so your solution keeps running smoothly and evolves with your business.'],
        ['Do you work with companies in other countries?', 'Yes. We work remotely with teams around the world, with online meetings and smooth communication throughout the project.'],
    ],
    pt: [
        ['Que tipo de sites vocês desenvolvem?', 'Sites institucionais, landing pages, lojas virtuais e aplicações web. Cada projeto é feito sob medida para o que o seu negócio precisa: desde apresentar seus serviços com clareza até vender online ou gerenciar processos internos.'],
        ['Vocês desenvolvem software sob medida?', 'Sim. Desenvolvemos sistemas de gestão, painéis administrativos, plataformas SaaS e integrações entre ferramentas. Começamos entendendo a sua operação para construir só o que realmente agrega valor.'],
        ['Como funciona um chatbot com inteligência artificial?', 'O assistente é treinado com as informações do seu negócio —serviços, perguntas frequentes, políticas— e responde em linguagem natural. Ele pode consultar seus sistemas, registrar dados e transferir para uma pessoa quando a conversa exigir.'],
        ['É possível integrar um chatbot ao WhatsApp?', 'Sim. Podemos conectar o assistente ao WhatsApp Business pela API oficial, além do seu site e de outros canais. Acompanhamos você nos requisitos de configuração de cada plataforma.'],
        ['Quanto tempo leva um projeto?', 'Depende do escopo. Um site institucional costuma ficar pronto em poucas semanas, e um sistema sob medida exige mais tempo. Depois da etapa de descoberta, compartilhamos um plano com etapas e prazos estimados.'],
        ['Vocês oferecem manutenção e suporte?', 'Sim. Oferecemos planos de manutenção, melhorias contínuas e suporte técnico para que a sua solução continue funcionando bem e evolua com o seu negócio.'],
        ['Vocês trabalham com empresas de outros países?', 'Sim. Trabalhamos de forma remota com equipes de vários países, com reuniões online e comunicação fluida durante todo o projeto.'],
    ],
};

export const STEPS: Record<Lang, [string, string, string[]][]> = {
    es: [
        ['Descubrimiento', 'Entendemos tu negocio, tus objetivos y los desafíos que necesitás resolver.', ['Reunión inicial', 'Relevamiento de procesos', 'Alcance y prioridades']],
        ['Diseño y estrategia', 'Definimos una experiencia digital alineada con las necesidades de tus usuarios.', ['Arquitectura de información', 'Prototipos navegables', 'Sistema visual']],
        ['Desarrollo e integración', 'Construimos soluciones eficientes, escalables y adaptadas a tu operación.', ['Entregas iterativas', 'Integraciones y APIs', 'Pruebas y puesta en marcha']],
        ['Evolución y soporte', 'Acompañamos el crecimiento de tu solución con mejoras y soporte.', ['Monitoreo', 'Mejoras continuas', 'Soporte técnico']],
    ],
    en: [
        ['Discovery', 'We get to know your business, your goals and the challenges you need to solve.', ['Kickoff meeting', 'Process mapping', 'Scope and priorities']],
        ['Design & strategy', 'We define a digital experience aligned with what your users need.', ['Information architecture', 'Clickable prototypes', 'Visual system']],
        ['Development & integration', 'We build efficient, scalable solutions tailored to your operation.', ['Iterative releases', 'Integrations and APIs', 'Testing and launch']],
        ['Evolution & support', 'We support your solution as it grows, with improvements and support.', ['Monitoring', 'Continuous improvements', 'Technical support']],
    ],
    pt: [
        ['Descoberta', 'Entendemos o seu negócio, seus objetivos e os desafios que você precisa resolver.', ['Reunião inicial', 'Levantamento de processos', 'Escopo e prioridades']],
        ['Design e estratégia', 'Definimos uma experiência digital alinhada com as necessidades dos seus usuários.', ['Arquitetura de informação', 'Protótipos navegáveis', 'Sistema visual']],
        ['Desenvolvimento e integração', 'Construímos soluções eficientes, escaláveis e adaptadas à sua operação.', ['Entregas iterativas', 'Integrações e APIs', 'Testes e lançamento']],
        ['Evolução e suporte', 'Acompanhamos o crescimento da sua solução com melhorias e suporte.', ['Monitoramento', 'Melhorias contínuas', 'Suporte técnico']],
    ],
};

export const TECH = ['React', 'Next.js', 'Astro', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'Supabase', 'PostgreSQL', 'Node.js', 'OpenAI', 'Docker'];

export const PRINCIPLES: Record<Lang, [string, string][]> = {
    es: [
        ['Cercanía', 'Hablás directamente con quienes diseñan y desarrollan tu proyecto.'],
        ['Claridad', 'Plazos, alcance y decisiones explicadas sin vueltas.'],
        ['Continuidad', 'Nos quedamos después del lanzamiento para que tu solución siga creciendo.'],
    ],
    en: [
        ['Closeness', 'You talk directly to the people who design and build your project.'],
        ['Clarity', 'Timelines, scope and decisions explained plainly.'],
        ['Continuity', 'We stay after launch so your solution keeps growing.'],
    ],
    pt: [
        ['Proximidade', 'Você fala diretamente com quem projeta e desenvolve o seu projeto.'],
        ['Clareza', 'Prazos, escopo e decisões explicados sem rodeios.'],
        ['Continuidade', 'Ficamos depois do lançamento para que a sua solução continue crescendo.'],
    ],
};

export const TEAM: Record<Lang, [string, string, string][]> = {
    es: [
        ['juan-morales', 'Juan Morales', 'Programador Full Stack · CEO'],
        ['santiago-fernandez', 'Santiago Fernández Salinas', 'Account Manager · Business Developer'],
        ['pablo-valdebenito', 'Pablo Valdebenito', 'Producción audiovisual y marketing digital'],
        ['julian-peruzzi', 'Julian Peruzzi', 'Programador Full Stack · Account Manager'],
    ],
    en: [
        ['juan-morales', 'Juan Morales', 'Full Stack Developer · CEO'],
        ['santiago-fernandez', 'Santiago Fernández Salinas', 'Account Manager · Business Developer'],
        ['pablo-valdebenito', 'Pablo Valdebenito', 'Video production and digital marketing'],
        ['julian-peruzzi', 'Julian Peruzzi', 'Full Stack Developer · Account Manager'],
    ],
    pt: [
        ['juan-morales', 'Juan Morales', 'Desenvolvedor Full Stack · CEO'],
        ['santiago-fernandez', 'Santiago Fernández Salinas', 'Account Manager · Business Developer'],
        ['pablo-valdebenito', 'Pablo Valdebenito', 'Produção audiovisual e marketing digital'],
        ['julian-peruzzi', 'Julian Peruzzi', 'Desenvolvedor Full Stack · Account Manager'],
    ],
};

/* ------------------------------------------------------------------ Devi One threads */
export type Msg = [from: 'user' | 'bot', text: string, source?: string];
export interface Thread { who: string; ch: IconName; time: string; last: string; msgs: Msg[] }
export const THREADS: Record<Lang, Thread[]> = {
    es: [
        { who: 'Mariana G.', ch: 'wa', time: '09:41', last: '¿Tienen turnos para este jueves?', msgs: [['user', 'Hola, ¿tienen turnos para este jueves?'], ['bot', 'Hola Mariana. El jueves hay disponibilidad a las 10:30 y a las 16:00. ¿Cuál te queda mejor?', 'Base de conocimiento · Agenda'], ['user', 'A las 16 está perfecto'], ['bot', 'Listo, te reservé el jueves a las 16:00. Te llega un recordatorio el día anterior.', 'Acción · Crear turno']] },
        { who: 'Carlos R.', ch: 'globe', time: '09:28', last: 'Quiero saber los medios de pago', msgs: [['user', '¿Qué medios de pago aceptan?'], ['bot', 'Aceptamos tarjetas de crédito y débito, transferencia bancaria y pagos con billetera virtual.', 'Base de conocimiento · Pagos'], ['user', '¿Puedo pagar en cuotas?'], ['bot', 'Sí, con tarjeta de crédito. Las cuotas disponibles dependen del banco emisor.', 'Base de conocimiento · Pagos']] },
        { who: 'Lucía P.', ch: 'ig', time: '08:57', last: 'Gracias, ¡muy clara la info!', msgs: [['user', '¿Hacen envíos al interior?'], ['bot', 'Sí, enviamos a todo el país. Te puedo calcular el costo con tu código postal.', 'Base de conocimiento · Envíos'], ['user', 'Gracias, ¡muy clara la info!']] },
    ],
    en: [
        { who: 'Mariana G.', ch: 'wa', time: '09:41', last: 'Any appointments this Thursday?', msgs: [['user', 'Hi, do you have any appointments this Thursday?'], ['bot', 'Hi Mariana. On Thursday we have openings at 10:30 and 16:00. Which works best for you?', 'Knowledge base · Calendar'], ['user', '16:00 is perfect'], ['bot', 'Done, you’re booked for Thursday at 16:00. You’ll get a reminder the day before.', 'Action · Create appointment']] },
        { who: 'Carlos R.', ch: 'globe', time: '09:28', last: 'I’d like to know the payment options', msgs: [['user', 'Which payment methods do you accept?'], ['bot', 'We accept credit and debit cards, bank transfers and digital wallet payments.', 'Knowledge base · Payments'], ['user', 'Can I pay in installments?'], ['bot', 'Yes, with a credit card. Available installments depend on the issuing bank.', 'Knowledge base · Payments']] },
        { who: 'Lucía P.', ch: 'ig', time: '08:57', last: 'Thanks, very clear info!', msgs: [['user', 'Do you ship nationwide?'], ['bot', 'Yes, we ship across the country. I can estimate the cost with your zip code.', 'Knowledge base · Shipping'], ['user', 'Thanks, very clear info!']] },
    ],
    pt: [
        { who: 'Mariana G.', ch: 'wa', time: '09:41', last: 'Tem horário nesta quinta?', msgs: [['user', 'Oi, vocês têm horário nesta quinta?'], ['bot', 'Oi, Mariana. Na quinta temos disponibilidade às 10:30 e às 16:00. Qual fica melhor para você?', 'Base de conhecimento · Agenda'], ['user', 'Às 16h está perfeito'], ['bot', 'Pronto, reservei para você na quinta às 16:00. Você vai receber um lembrete no dia anterior.', 'Ação · Criar agendamento']] },
        { who: 'Carlos R.', ch: 'globe', time: '09:28', last: 'Quero saber as formas de pagamento', msgs: [['user', 'Quais formas de pagamento vocês aceitam?'], ['bot', 'Aceitamos cartões de crédito e débito, transferência bancária e pagamentos com carteira digital.', 'Base de conhecimento · Pagamentos'], ['user', 'Posso parcelar?'], ['bot', 'Sim, no cartão de crédito. As parcelas disponíveis dependem do banco emissor.', 'Base de conhecimento · Pagamentos']] },
        { who: 'Lucía P.', ch: 'ig', time: '08:57', last: 'Obrigada, informação muito clara!', msgs: [['user', 'Vocês entregam no interior?'], ['bot', 'Sim, entregamos em todo o país. Posso calcular o frete com o seu CEP.', 'Base de conhecimento · Entregas'], ['user', 'Obrigada, informação muito clara!']] },
    ],
};
export const threadHtml = (t: Thread) =>
    t.msgs.map(([f, m, s]) => `<div class="bubble bubble-${f} animate-msg-in">${m}</div>${s ? `<div class="flex items-center gap-1.5 pl-0.5 font-mono text-[10.5px] text-[#7581ab] [&_svg]:size-3">${ic('book')} ${s}</div>` : ''}`).join('');

/* ------------------------------------------------------------------ interactive demo scenarios */
type Step = ['user' | 'bot' | 'ev', string] | ['card', [string, [label: string, value: string, img?: string][]]];
export interface Scenario { t: string; d: string; name: string; tools: string[]; script: Step[]; quick: Record<string, [reply: string, event: string]> }
export const SCEN: Record<Lang, Scenario[]> = {
    es: [
        {
            t: 'Atención al cliente', d: 'Estado de un pedido', name: 'Asistente · Tienda online', tools: ['Sistema de pedidos', 'WhatsApp'],
            script: [
                ['user', 'Hola, hice un pedido el lunes y todavía no me llegó.'],
                ['ev', 'Detecta la intención: estado de pedido'],
                ['bot', 'Hola, lamento la demora. ¿Me pasás el número de pedido o el correo con el que compraste?'],
                ['user', 'Es el 10482'],
                ['ev', 'Consulta el pedido en el sistema'],
                ['card', ['Pedido #10482', [['Estado', 'En camino'], ['Despachado', 'Miércoles'], ['Entrega estimada', 'Viernes']]]],
                ['bot', 'Tu pedido salió el miércoles y llega el viernes. ¿Querés que te avise por WhatsApp cuando esté en reparto?'],
            ],
            quick: { 'Sí, avisame': ['Listo, te aviso apenas el repartidor lo tenga en camino.', 'Programa una notificación'], 'Hablar con una persona': ['Te derivo con alguien del equipo. Ya le compartí el detalle de tu pedido para que no tengas que repetirlo.', 'Deriva a un agente humano con contexto'] },
        },
        {
            t: 'Consultas sobre productos', d: 'Catálogo y recomendaciones', name: 'Asistente · Catálogo', tools: ['Catálogo', 'Stock'],
            script: [
                ['user', '¿Tienen zapatillas para correr en talle 42?'],
                ['ev', 'Busca en el catálogo con filtro de talle'],
                ['bot', 'Sí, hay tres modelos con talle 42 disponible:'],
                ['card', ['Running · talle 42', [['Ruta Pro', 'Asfalto', '/images/mockups/ruta-pro.avif'], ['Trail Norte', 'Montaña', '/images/mockups/trail-norte.avif'], ['Daily Fit', 'Uso diario', '/images/mockups/daily-fit.avif']]]],
                ['user', '¿Cuál me conviene para correr en la calle?'],
                ['ev', 'Responde con la ficha técnica del producto'],
                ['bot', 'Para asfalto te recomiendo Ruta Pro: tiene más amortiguación y una suela pensada para superficies duras.'],
            ],
            quick: { 'Agregar al carrito': ['Agregué Ruta Pro talle 42 a tu carrito. ¿Querés finalizar la compra?', 'Crea el carrito'], 'Medios de pago': ['Podés pagar con tarjeta, transferencia o billetera virtual.', 'Consulta la base de conocimiento'] },
        },
        {
            t: 'Gestión de reservas', d: 'Disponibilidad y confirmación', name: 'Asistente · Restaurante', tools: ['Agenda', 'Correo'],
            script: [
                ['user', 'Quiero reservar una mesa para 4 el sábado a la noche.'],
                ['ev', 'Consulta disponibilidad en la agenda'],
                ['bot', 'Con gusto. Para el sábado tengo lugar para 4 personas en estos horarios:'],
                ['card', ['Sábado · 4 personas', [['20:30', 'Disponible'], ['21:00', 'Disponible'], ['22:15', 'Disponible']]]],
                ['user', 'A las 21, a nombre de Lucía Pérez.'],
                ['ev', 'Crea la reserva y envía confirmación'],
                ['bot', 'Reserva confirmada: sábado a las 21:00, 4 personas, a nombre de Lucía Pérez. Te envié el detalle por correo.'],
            ],
            quick: { 'Cambiar horario': ['Sin problema. ¿Preferís 20:30 o 22:15?', 'Libera el horario anterior'], 'Es un cumpleaños': ['¡Qué lindo! Lo dejo anotado para que el equipo lo tenga en cuenta.', 'Agrega una nota a la reserva'] },
        },
        {
            t: 'Captación de clientes', d: 'Calificar y derivar', name: 'Asistente · Estudio contable', tools: ['CRM', 'Calendario'],
            script: [
                ['user', 'Hola, necesito ayuda con la contabilidad de mi empresa.'],
                ['ev', 'Detecta un potencial cliente'],
                ['bot', 'Hola, gracias por escribirnos. Para orientarte mejor: ¿cuántas personas trabajan en tu empresa?'],
                ['user', 'Somos 12.'],
                ['bot', '¿Y buscás llevar la contabilidad mensual, resolver algo puntual o ambas cosas?'],
                ['user', 'La contabilidad mensual.'],
                ['ev', 'Registra el contacto calificado en el CRM'],
                ['bot', 'Perfecto. Un asesor te contacta hoy. Si preferís, podés agendar una llamada de 20 minutos directamente.'],
            ],
            quick: { 'Agendar llamada': ['Tengo lugar mañana a las 11:00 o a las 15:00. ¿Cuál te queda mejor?', 'Consulta el calendario del equipo'], 'Prefiero que me escriban': ['Perfecto. ¿A qué correo te escribimos?', 'Solicita el dato de contacto'] },
        },
    ],
    en: [
        {
            t: 'Customer support', d: 'Order status', name: 'Assistant · Online store', tools: ['Order system', 'WhatsApp'],
            script: [
                ['user', 'Hi, I placed an order on Monday and it still hasn’t arrived.'],
                ['ev', 'Detects the intent: order status'],
                ['bot', 'Hi, sorry for the delay. Could you share your order number or the email you used to buy?'],
                ['user', 'It’s 10482'],
                ['ev', 'Looks up the order in the system'],
                ['card', ['Order #10482', [['Status', 'On its way'], ['Shipped', 'Wednesday'], ['Estimated delivery', 'Friday']]]],
                ['bot', 'Your order shipped on Wednesday and arrives on Friday. Want me to notify you on WhatsApp when it’s out for delivery?'],
            ],
            quick: { 'Yes, let me know': ['Done, I’ll let you know as soon as the courier is on the way.', 'Schedules a notification'], 'Talk to a person': ['I’m handing you over to someone on the team. I already shared your order details so you don’t have to repeat them.', 'Hands off to a human agent with context'] },
        },
        {
            t: 'Product questions', d: 'Catalog and recommendations', name: 'Assistant · Catalog', tools: ['Catalog', 'Inventory'],
            script: [
                ['user', 'Do you have running shoes in size 9?'],
                ['ev', 'Searches the catalog filtered by size'],
                ['bot', 'Yes, there are three models available in size 9:'],
                ['card', ['Running · size 9', [['Ruta Pro', 'Road', '/images/mockups/ruta-pro.avif'], ['Trail Norte', 'Trail', '/images/mockups/trail-norte.avif'], ['Daily Fit', 'Everyday', '/images/mockups/daily-fit.avif']]]],
                ['user', 'Which one is best for running on the street?'],
                ['ev', 'Answers from the product spec sheet'],
                ['bot', 'For road running I recommend Ruta Pro: it has more cushioning and a sole designed for hard surfaces.'],
            ],
            quick: { 'Add to cart': ['I added Ruta Pro size 9 to your cart. Would you like to check out?', 'Creates the cart'], 'Payment methods': ['You can pay by card, bank transfer or digital wallet.', 'Checks the knowledge base'] },
        },
        {
            t: 'Booking management', d: 'Availability and confirmation', name: 'Assistant · Restaurant', tools: ['Calendar', 'Email'],
            script: [
                ['user', 'I’d like to book a table for 4 on Saturday night.'],
                ['ev', 'Checks availability in the calendar'],
                ['bot', 'Happy to help. On Saturday I have room for 4 at these times:'],
                ['card', ['Saturday · 4 people', [['20:30', 'Available'], ['21:00', 'Available'], ['22:15', 'Available']]]],
                ['user', '21:00, under the name Lucía Pérez.'],
                ['ev', 'Creates the booking and sends a confirmation'],
                ['bot', 'Booking confirmed: Saturday at 21:00, 4 people, under Lucía Pérez. I emailed you the details.'],
            ],
            quick: { 'Change time': ['No problem. Would you prefer 20:30 or 22:15?', 'Frees up the previous slot'], 'It’s a birthday': ['How lovely! I’ll note it so the team keeps it in mind.', 'Adds a note to the booking'] },
        },
        {
            t: 'Lead generation', d: 'Qualify and route', name: 'Assistant · Accounting firm', tools: ['CRM', 'Calendar'],
            script: [
                ['user', 'Hi, I need help with my company’s accounting.'],
                ['ev', 'Detects a potential client'],
                ['bot', 'Hi, thanks for reaching out. To point you in the right direction: how many people work at your company?'],
                ['user', 'We’re 12.'],
                ['bot', 'And are you looking for monthly bookkeeping, help with a one-off issue, or both?'],
                ['user', 'Monthly bookkeeping.'],
                ['ev', 'Logs the qualified lead in the CRM'],
                ['bot', 'Perfect. An advisor will contact you today. If you prefer, you can book a 20-minute call right away.'],
            ],
            quick: { 'Book a call': ['I have openings tomorrow at 11:00 or 15:00. Which works best for you?', 'Checks the team calendar'], 'I’d rather get an email': ['Perfect. Which email should we write to?', 'Asks for contact details'] },
        },
    ],
    pt: [
        {
            t: 'Atendimento ao cliente', d: 'Status de um pedido', name: 'Assistente · Loja virtual', tools: ['Sistema de pedidos', 'WhatsApp'],
            script: [
                ['user', 'Oi, fiz um pedido na segunda e ainda não chegou.'],
                ['ev', 'Detecta a intenção: status do pedido'],
                ['bot', 'Oi, sinto muito pela demora. Pode me passar o número do pedido ou o e-mail usado na compra?'],
                ['user', 'É o 10482'],
                ['ev', 'Consulta o pedido no sistema'],
                ['card', ['Pedido #10482', [['Status', 'A caminho'], ['Despachado', 'Quarta-feira'], ['Entrega prevista', 'Sexta-feira']]]],
                ['bot', 'Seu pedido saiu na quarta e chega na sexta. Quer que eu avise pelo WhatsApp quando sair para entrega?'],
            ],
            quick: { 'Sim, me avise': ['Pronto, aviso assim que o entregador estiver a caminho.', 'Agenda uma notificação'], 'Falar com uma pessoa': ['Vou transferir você para alguém da equipe. Já compartilhei os detalhes do seu pedido para você não precisar repetir.', 'Transfere para um atendente humano com contexto'] },
        },
        {
            t: 'Dúvidas sobre produtos', d: 'Catálogo e recomendações', name: 'Assistente · Catálogo', tools: ['Catálogo', 'Estoque'],
            script: [
                ['user', 'Vocês têm tênis de corrida no tamanho 41?'],
                ['ev', 'Busca no catálogo filtrando por tamanho'],
                ['bot', 'Sim, há três modelos disponíveis no tamanho 41:'],
                ['card', ['Corrida · tamanho 41', [['Ruta Pro', 'Asfalto', '/images/mockups/ruta-pro.avif'], ['Trail Norte', 'Trilha', '/images/mockups/trail-norte.avif'], ['Daily Fit', 'Dia a dia', '/images/mockups/daily-fit.avif']]]],
                ['user', 'Qual é melhor para correr na rua?'],
                ['ev', 'Responde com a ficha técnica do produto'],
                ['bot', 'Para asfalto, recomendo o Ruta Pro: tem mais amortecimento e uma sola pensada para superfícies duras.'],
            ],
            quick: { 'Adicionar ao carrinho': ['Adicionei o Ruta Pro tamanho 41 ao seu carrinho. Quer finalizar a compra?', 'Cria o carrinho'], 'Formas de pagamento': ['Você pode pagar com cartão, Pix, transferência ou carteira digital.', 'Consulta a base de conhecimento'] },
        },
        {
            t: 'Gestão de reservas', d: 'Disponibilidade e confirmação', name: 'Assistente · Restaurante', tools: ['Agenda', 'E-mail'],
            script: [
                ['user', 'Quero reservar uma mesa para 4 no sábado à noite.'],
                ['ev', 'Consulta a disponibilidade na agenda'],
                ['bot', 'Com prazer. No sábado tenho lugar para 4 pessoas nestes horários:'],
                ['card', ['Sábado · 4 pessoas', [['20:30', 'Disponível'], ['21:00', 'Disponível'], ['22:15', 'Disponível']]]],
                ['user', 'Às 21h, em nome de Lucía Pérez.'],
                ['ev', 'Cria a reserva e envia a confirmação'],
                ['bot', 'Reserva confirmada: sábado às 21:00, 4 pessoas, em nome de Lucía Pérez. Enviei os detalhes por e-mail.'],
            ],
            quick: { 'Mudar horário': ['Sem problema. Prefere 20:30 ou 22:15?', 'Libera o horário anterior'], 'É um aniversário': ['Que legal! Vou deixar anotado para a equipe ficar sabendo.', 'Adiciona uma observação à reserva'] },
        },
        {
            t: 'Captação de clientes', d: 'Qualificar e encaminhar', name: 'Assistente · Escritório de contabilidade', tools: ['CRM', 'Calendário'],
            script: [
                ['user', 'Oi, preciso de ajuda com a contabilidade da minha empresa.'],
                ['ev', 'Detecta um potencial cliente'],
                ['bot', 'Oi, obrigado pelo contato. Para orientar melhor: quantas pessoas trabalham na sua empresa?'],
                ['user', 'Somos 12.'],
                ['bot', 'E você procura a contabilidade mensal, resolver algo pontual ou as duas coisas?'],
                ['user', 'A contabilidade mensal.'],
                ['ev', 'Registra o contato qualificado no CRM'],
                ['bot', 'Perfeito. Um consultor entra em contato hoje. Se preferir, você pode agendar uma ligação de 20 minutos agora mesmo.'],
            ],
            quick: { 'Agendar ligação': ['Tenho horário amanhã às 11:00 ou às 15:00. Qual fica melhor para você?', 'Consulta o calendário da equipe'], 'Prefiro receber um e-mail': ['Perfeito. Para qual e-mail escrevemos?', 'Solicita o contato'] },
        },
    ],
};
