/* Devanthos — redesign prototype. Vanilla JS, hash router, no build step. */
(() => {
    'use strict';

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;
    const IMG = '../../public/images';

    /* ------------------------------------------------------------------ icons (lucide-style) */
    const P = {
        arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
        down: '<path d="m6 9 6 6 6-6"/>',
        globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
        cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
        layout: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
        msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
        zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
        plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
        spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4"/><path d="M21 5h-4"/>',
        check: '<path d="M20 6 9 17l-5-5"/>',
        clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
        cal: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
        user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
        users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
        db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
        book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
        chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
        sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
        inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
        layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
        code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
        phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
        send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
        mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',
        wa: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.2 8.6c0 3.4 2.8 6.2 6.2 6.2l.9-1.6-2-1-1 1c-1-.4-2.1-1.5-2.5-2.5l1-1-1-2z"/>',
        ig: '<rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
        in: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
        gh: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
        file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
        flow: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
        shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
        refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
        ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
        search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
        info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
        server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
        gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
        moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
        pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    };
    const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
    const arrow = ic('arrow', 'arrow');

    const LOGO_D = [
        'm203 350 44-1c1 0 3 0 5-2l83-86c3-3 3-7 0-10l-83-86-4-2h-47c-7 2-8 10-4 15l77 78-77 77c-4 7-2 15 6 17Z',
        'M460 147A229 229 0 0 0 265 40H34c-7 0-12 6-12 13v55c0 7 5 12 12 12h13c7 0 13 6 13 12v15c0 2 1 3 3 3h66c2 0 4-1 4-3v-15c0-6 5-12 12-12h123a140 140 0 0 1 120 66c12 21 18 44 18 70s-6 49-18 70-29 37-50 48c-20 12-44 18-70 18l-123-1c-7 0-12-5-12-12V166c0-1-2-3-4-3H63c-2 0-3 1-3 3v213c0 6-6 12-13 12H34c-7 0-12 5-12 12v56c0 7 5 13 12 13h232a229 229 0 0 0 194-106c20-33 30-70 30-110s-10-77-30-109ZM107 386c0 2-2 4-4 4H90c-2 0-3-2-3-4V216c0-2 1-3 3-3h13c2 0 4 1 4 3v170Z',
    ];
    const logoMark = (attrs = 'fill="currentColor"') => `<svg viewBox="0 0 512 512" aria-hidden="true">${LOGO_D.map((d) => `<path ${attrs} d="${d}"/>`).join('')}</svg>`;
    const brand = (extra = '') => `<a href="#/" class="brand ${extra}" aria-label="Devanthos — inicio"><span class="brand-d" aria-hidden="true">${logoMark()}</span><span aria-hidden="true">evanthos</span></a>`;

    /* ------------------------------------------------------------------ data */
    const WA = 'https://wa.me/5492646629632?text=Hola%2C%20quiero%20hablar%20sobre%20un%20proyecto';

    // ponytail: only projects present in the current site's gallery (src/components/interfaces/Galeria.tsx).
    const PROJECTS = [
        { slug: 'altos-de-monardez', name: 'Altos de Monardez', cat: 'Turismo y eventos', ind: 'Centro de eventos', loc: 'La Serena, Chile', img: '164', c: '#e9e4da', desc: 'Sitio web para un centro de eventos en La Serena: presenta sus espacios y facilita que nuevos clientes consulten por su fecha.' },
        { slug: 'sabor-y-encanto', name: 'Sabor y Encanto', cat: 'Gastronomía', ind: 'Restaurante', loc: '—', img: '589', c: '#efe3d6', desc: 'Presencia digital para un restaurante de comida típica peruana, con su propuesta y su carta al alcance de cualquier dispositivo.' },
        { slug: 'jireh-english', name: 'Jireh English Academy', cat: 'Educación', ind: 'Academia de inglés', loc: 'La Serena, Chile', img: '670', c: '#e1e6f4', desc: 'Sitio para una academia de inglés que comunica sus programas con claridad y acerca a futuros alumnos.' },
        { slug: 'el-rinconcito', name: 'El Rinconcito', cat: 'Turismo y eventos', ind: 'Cabañas, spa y piscina', loc: 'La Serena, Chile', img: '498', c: '#dfe9e3', desc: 'Sitio web para un complejo de cabañas, spa y piscina, pensado para mostrar la experiencia y recibir consultas de reserva.' },
        { slug: 'proviser', name: 'Proviser', cat: 'Industria y servicios', ind: 'Insumos y equipos de minería', loc: 'La Serena, Chile', img: '205', c: '#e3e5ea', desc: 'Presencia digital para una empresa de insumos y equipos para minería, orientada a clientes industriales.' },
        { slug: 'dominga-dominguez', name: 'Dominga Dominguez', cat: 'Gastronomía', ind: 'Restaurante', loc: 'Coquimbo, Chile', img: '820', c: '#f0e6dc', desc: 'Sitio para un restaurante de comida típica de la región en Coquimbo.' },
        { slug: 'trenza-matrimonios', name: 'Trenza Matrimonios', cat: 'Turismo y eventos', ind: 'Fotografía y video', loc: 'La Serena, Chile', img: '227', c: '#ece6e6', desc: 'Portfolio web para un servicio de fotografía y video de matrimonios.' },
        { slug: 'oakland-services', name: 'Oakland Services', cat: 'Industria y servicios', ind: 'Arriendo de andamios y herramientas', loc: '—', img: '454', c: '#e6e8ec', desc: 'Sitio web para una empresa de arriendo de andamios y herramientas.' },
        { slug: 'destape-ls', name: 'Destape LS', cat: 'Industria y servicios', ind: 'Servicios sanitarios', loc: '—', img: '879', c: '#e2e9ee', desc: 'Sitio web para una empresa de destape y limpieza de fosas sépticas.' },
    ];
    const SERVICES = 'Diseño y desarrollo web';

    const FAQ_HOME = [
        ['¿Qué tipo de sitios web desarrollan?', 'Sitios corporativos, landing pages, tiendas online y aplicaciones web. Cada proyecto se diseña a medida según lo que necesita tu negocio: desde mostrar tus servicios con claridad hasta vender online o gestionar procesos internos.'],
        ['¿Pueden desarrollar software a medida?', 'Sí. Desarrollamos sistemas de gestión, paneles administrativos, plataformas SaaS e integraciones entre herramientas. Empezamos entendiendo tu operación para construir solo lo que realmente aporta valor.'],
        ['¿Cómo funciona un chatbot con inteligencia artificial?', 'El asistente se entrena con la información de tu negocio —servicios, preguntas frecuentes, políticas— y responde en lenguaje natural. Puede consultar tus sistemas, registrar datos y derivar a una persona cuando la conversación lo requiere.'],
        ['¿Se puede integrar un chatbot con WhatsApp?', 'Sí. Podemos conectar el asistente a WhatsApp Business mediante la API oficial, además de tu sitio web y otros canales. Te acompañamos en los requisitos de configuración de cada plataforma.'],
        ['¿Cuánto tiempo tarda un proyecto?', 'Depende del alcance. Un sitio institucional suele resolverse en pocas semanas y un sistema a medida requiere más tiempo. Después de la etapa de descubrimiento te compartimos un plan con etapas y plazos estimados.'],
        ['¿Ofrecen mantenimiento y soporte?', 'Sí. Ofrecemos planes de mantenimiento, mejoras continuas y soporte técnico para que tu solución siga funcionando bien y evolucione con tu negocio.'],
        ['¿Trabajan con empresas de otros países?', 'Sí. Trabajamos de forma remota con equipos de distintos países de Latinoamérica, con reuniones online y comunicación fluida durante todo el proyecto.'],
    ];

    const STEPS = [
        ['Descubrimiento', 'Entendemos tu negocio, tus objetivos y los desafíos que necesitás resolver.', ['Reunión inicial', 'Relevamiento de procesos', 'Alcance y prioridades']],
        ['Diseño y estrategia', 'Definimos una experiencia digital alineada con las necesidades de tus usuarios.', ['Arquitectura de información', 'Prototipos navegables', 'Sistema visual']],
        ['Desarrollo e integración', 'Construimos soluciones eficientes, escalables y adaptadas a tu operación.', ['Entregas iterativas', 'Integraciones y APIs', 'Pruebas y puesta en marcha']],
        ['Evolución y soporte', 'Acompañamos el crecimiento de tu solución con mejoras y soporte.', ['Monitoreo', 'Mejoras continuas', 'Soporte técnico']],
    ];

    const TECH = ['React', 'Next.js', 'Astro', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'Supabase', 'PostgreSQL', 'Node.js', 'OpenAI', 'Docker'];

    /* ------------------------------------------------------------------ partials */
    const split = (text) => text.split(' ').map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ');
    const sh = (label, title, lead = '') => `
        <div class="sec-head">
            <span class="label rv">${label}</span>
            <h2 class="display h2 split">${split(title)}</h2>
            ${lead ? `<p class="lead rv" style="--i:2">${lead}</p>` : ''}
        </div>`;

    const faqList = (items) => `<div class="faq">${items.map(([q, a], i) => `
        <div class="qa rv" style="--i:${i}" data-open="false">
            <button aria-expanded="false" aria-controls="qa-${i}" id="qb-${i}">${q}<span class="pm" aria-hidden="true"></span></button>
            <div class="ans" id="qa-${i}" role="region" aria-labelledby="qb-${i}"><div><p>${a}</p></div></div>
        </div>`).join('')}</div>`;

    const faqSection = (items, title = 'Preguntas frecuentes') => `
        <section class="section" id="faq"><div class="wrap faq-wrap">
            <div class="sec-left">
                <span class="label rv">10 — FAQ</span>
                <h2 class="display h2 split">${split(title)}</h2>
                <p class="muted rv" style="--i:2">¿Tenés otra pregunta? <a class="link accent" href="#/contacto">Escribinos ${arrow}</a></p>
            </div>
            ${faqList(items)}
        </div></section>`;

    const processSection = (label = '07 — Proceso', white = false) => `
        <section class="section ${white ? 'white' : ''}" id="proceso"><div class="wrap">
            ${sh(label, 'De una idea a una solución real.', 'Un proceso claro, con entregas visibles en cada etapa y decisiones tomadas en conjunto.')}
            <div class="process" data-process>
                <div class="track" aria-hidden="true"><i></i></div>
                ${STEPS.map(([t, d, l], i) => `
                <div class="step rv" style="--i:${i}">
                    <span class="n">0${i + 1}</span>
                    <h3>${t}</h3>
                    <p>${d}</p>
                    <ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul>
                </div>`).join('')}
            </div>
        </div></section>`;

    const ctaSection = () => `
        <section class="section cta" id="cta">
            <div class="geo" aria-hidden="true">${logoMark('fill="none" stroke="#fff" stroke-width="1.2"')}</div>
            <div class="wrap grid12">
                <span class="label rv" style="grid-column:1/-1;color:#c9d1f3">11 — Empecemos</span>
                <h2 class="display split">${split('Tu próximo proyecto empieza con una conversación.')}</h2>
                <div class="bottom rv">
                    <p>Contanos qué necesitás. Nosotros te ayudamos a convertirlo en una solución digital.</p>
                    <div class="ctas">
                        <a href="#/contacto" class="btn btn-white mag">Hablemos de tu proyecto ${arrow}</a>
                        <a href="${WA}" target="_blank" rel="noopener" class="btn btn-ghost on-dark mag">${ic('wa')} Contactar por WhatsApp</a>
                    </div>
                </div>
            </div>
        </section>`;

    const mediaFor = (p, i) => `<div class="proj-media" style="--c:${p.c}"><span class="num">${String(i + 1).padStart(2, '0')} / ${p.cat}</span><img src="${IMG}/gallery/${p.img}_1x_shots_so.avif" alt="Sitio web de ${p.name} en dispositivos" loading="lazy" /></div>`;

    const metaRows = (p) => `<div class="meta-row">
        <div><span>Industria</span><span>${p.ind}</span></div>
        <div><span>Ubicación</span><span>${p.loc}</span></div>
        <div><span>Servicios</span><span>${SERVICES}</span></div>
    </div>`;

    /* ------------------------------------------------------------------ chrome */
    const NAV = [
        ['Proyectos', '#/proyectos'],
        ['Devi One', '#/devi'],
        ['Nosotros', '#/nosotros'],
        ['Contacto', '#/contacto'],
    ];
    function renderChrome() {
        document.getElementById('nav').innerHTML = `
        <div class="wrap">
            ${brand()}
            <nav class="nav-links" aria-label="Principal">
                <div class="dd" data-open="false">
                    <button aria-expanded="false" aria-haspopup="true">Servicios ${ic('down')}</button>
                    <div class="dd-panel" role="menu">
                        <a href="#/desarrollo" role="menuitem"><span class="ico">${ic('code')}</span><strong>Desarrollo web y software</strong><span>Sitios, tiendas online, apps móviles y software a medida.</span></a>
                        <a href="#/ia" role="menuitem"><span class="ico">${ic('spark')}</span><strong>Chatbots e inteligencia artificial</strong><span>Agentes conversacionales y automatización de procesos.</span></a>
                    </div>
                </div>
                ${NAV.map(([t, h]) => `<a href="${h}" data-nav="${h}">${t}${t === 'Devi One' ? ' <span class="tag">IA</span>' : ''}</a>`).join('')}
            </nav>
            <div class="nav-cta">
                <button class="theme-btn" aria-label="Cambiar entre modo claro y oscuro">${ic('moon')}${ic('sun')}</button>
                <a href="#/contacto" class="btn btn-dark btn-sm mag">Hablemos de tu proyecto ${arrow}</a>
                <button class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="mnav"><span></span></button>
            </div>
        </div>`;

        const m = [['Desarrollo web y apps', '#/desarrollo', 'Servicio'], ['Chatbots e IA', '#/ia', 'Servicio'], ['Proyectos', '#/proyectos', '09'], ['Devi One', '#/devi', 'Producto'], ['Nosotros', '#/nosotros', ''], ['Contacto', '#/contacto', '']];
        document.getElementById('mnav').innerHTML = `
            ${m.map(([t, h, s], i) => `<a class="mlink" href="${h}" style="--i:${i}">${t}<small>${s}</small></a>`).join('')}
            <div class="mfoot">
                <a href="#/contacto" class="btn btn-primary">Hablemos de tu proyecto ${arrow}</a>
                <a href="${WA}" target="_blank" rel="noopener" class="btn btn-ghost">${ic('wa')} WhatsApp</a>
            </div>`;

        document.getElementById('footer').innerHTML = `
        <div class="wrap">
            <div class="foot-top">
                <div class="foot-brand">
                    ${brand()}
                    <p>Estudio de desarrollo de software e inteligencia artificial. Diseñamos y construimos experiencias web, software a medida y asistentes inteligentes para empresas que quieren evolucionar.</p>
                    <a href="mailto:contacto@devanthos.com" class="link" style="color:#fff">contacto@devanthos.com ${arrow}</a>
                </div>
                <div class="foot-col"><h4>Servicios</h4><a href="#/desarrollo">Desarrollo web</a><a href="#/desarrollo">Aplicaciones móviles</a><a href="#/desarrollo">Software a medida</a><a href="#/ia">Chatbots con IA</a><a href="#/ia">Automatización</a></div>
                <div class="foot-col"><h4>Productos</h4><a href="#/devi">Devi One</a></div>
                <div class="foot-col"><h4>Empresa</h4><a href="#/nosotros">Nosotros</a><a href="#/proyectos">Proyectos</a><a href="#/contacto">Contacto</a><a href="#/sistema">Sistema de diseño</a></div>
                <div class="foot-col"><h4>Redes</h4>
                    <a href="https://www.instagram.com/devanthos/" target="_blank" rel="noopener">Instagram</a>
                    <a href="https://www.linkedin.com/in/devanthos-agency-078883374/" target="_blank" rel="noopener">LinkedIn</a>
                    <a href="https://github.com/Devanthos-Agency" target="_blank" rel="noopener">GitHub</a>
                </div>
            </div>
            <div class="foot-word" aria-hidden="true">Devanthos</div>
            <div class="foot-bot">
                <span>© 2026 Devanthos. Todos los derechos reservados.</span>
                <nav aria-label="Legal"><a href="#/">Términos y condiciones</a><a href="#/">Política de privacidad</a></nav>
            </div>
        </div>`;
    }

    /* ------------------------------------------------------------------ home */
    const heroVisual = () => `
        <div class="hero-visual" data-parallax aria-hidden="true">
            <svg class="hv-layer hv-geo" data-depth="4" viewBox="0 0 600 600" fill="none">
                <circle cx="420" cy="250" r="220" stroke="#E2E6EF"/>
                <circle cx="420" cy="250" r="150" stroke="#E2E6EF" stroke-dasharray="2 6"/>
                <path d="M90 520 L420 250" stroke="#E2E6EF"/>
                <rect x="380" y="210" width="80" height="80" stroke="#6378CE" stroke-opacity=".5"/>
                <path d="M420 30v40M420 430v40M200 250h40M600 250h-40" stroke="#384D9C" stroke-opacity=".5"/>
            </svg>
            <div class="hv-layer hv-browser" data-depth="10">
                <div class="win">
                    <div class="win-bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">tuempresa.com</div></div>
                    <div class="mini-site">
                        <div class="ms-nav"><b>Norte Estudio</b><span><i></i><i></i><i></i></span></div>
                        <div class="ms-hero">
                            <div><h4>Espacios que cuentan historias.</h4><p>Arquitectura e interiores para proyectos residenciales y comerciales.</p><span class="ms-btn">Agendar visita</span></div>
                            <div class="ms-img"></div>
                        </div>
                        <div class="ms-cards"><div><i></i><i></i><i></i></div><div><i></i><i></i><i></i></div><div><i></i><i></i><i></i></div></div>
                    </div>
                </div>
            </div>
            <svg class="hv-lines" viewBox="0 0 600 600" preserveAspectRatio="none">
                <path class="flow" d="M110 400 C 110 470, 200 500, 300 500" stroke="#384D9C" stroke-width="1.2" vector-effect="non-scaling-stroke" fill="none"/>
                <path class="flow" d="M520 120 C 560 160, 560 230, 540 300" stroke="#6378CE" stroke-width="1.2" vector-effect="non-scaling-stroke" fill="none"/>
            </svg>
            <div class="hv-layer hv-chat" data-depth="18">
                <div class="win chat-win">
                    <div class="chat-head"><span class="avatar">${ic('spark')}</span><div><b>Asistente de Norte Estudio</b><small>En línea</small></div></div>
                    <div class="chat-body" id="hero-chat"></div>
                    <div class="chat-input"><span>Escribí tu mensaje…</span><i>${ic('send')}</i></div>
                </div>
            </div>
            <div class="hv-layer hv-node" data-depth="22"><div class="node"><span class="ico">${ic('cal')}</span><div><b>Visita agendada</b><small>calendar.sync()</small></div></div></div>
            <div class="hv-layer hv-node2" data-depth="14"><div class="node"><span class="ico">${ic('db')}</span><div><b>Contacto registrado</b><small>crm.create()</small></div></div></div>
        </div>`;

    const capA = () => `
        <article class="cap cap-a rv">
            <div class="cap-top">
                <span class="idx">A / DESARROLLO</span>
                <h3 class="h3">Desarrollo web y software</h3>
                <p class="muted">Construimos soluciones digitales rápidas, escalables y diseñadas para acompañar el crecimiento de tu negocio.</p>
                <ul class="cap-list">${['Sitios web corporativos', 'Tiendas online', 'Aplicaciones móviles', 'Aplicaciones web y SaaS', 'Software a medida', 'Integraciones y APIs'].map((x, i) => `<li><span class="idx">0${i + 1}</span>${x}</li>`).join('')}</ul>
            </div>
            <div class="cap-stage" aria-hidden="true">
                <div class="win">
                    <div class="win-bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">tienda.tuempresa.com</div></div>
                    <div class="mini-site">
                        <div class="ms-nav"><b>Atelier</b><span><i></i><i></i>${ic('cart')}</span></div>
                        <div class="ms-hero"><div><h4>Nueva colección.</h4><p>Envíos a todo el país.</p><span class="ms-btn">Ver productos</span></div><div class="ms-img"></div></div>
                    </div>
                </div>
                <div class="panel">
                    <div class="panel-h"><b>Pedidos</b><span class="chip"><span class="dot"></span>Hoy</span></div>
                    <div class="bars">${[38, 52, 44, 70, 58, 86, 64].map((h, i) => `<i class="${i === 5 ? 'hi' : ''}" style="height:${h}%"></i>`).join('')}</div>
                    <div class="rows"><div><span>#1042 · Envío</span><span class="st ok">Pagado</span></div><div><span>#1041 · Retiro</span><span class="st">Preparando</span></div></div>
                </div>
            </div>
            <div class="cap-foot"><a href="#/desarrollo" class="link">Explorar desarrollo web ${arrow}</a><span class="idx">React · Astro · Node</span></div>
        </article>`;

    const capB = () => `
        <article class="cap cap-b rv" style="--i:1">
            <div class="cap-top">
                <span class="idx">B / INTELIGENCIA ARTIFICIAL</span>
                <h3 class="h3">Inteligencia artificial y chatbots</h3>
                <p class="muted">Automatizamos conversaciones y procesos mediante asistentes inteligentes que se adaptan a las necesidades de tu empresa.</p>
                <ul class="cap-list">${['Chatbots con IA', 'Agentes conversacionales', 'Atención automatizada', 'Integración con WhatsApp', 'Automatización de procesos', 'Integración con tus sistemas'].map((x, i) => `<li><span class="idx">0${i + 1}</span>${x}</li>`).join('')}</ul>
            </div>
            <div class="cap-stage" aria-hidden="true">
                <div class="win dark-win chat-mini">
                    <div class="chat-head" style="border-color:var(--line-dark);color:#fff"><span class="avatar">${ic('spark')}</span><div><b>Asistente · WhatsApp</b><small style="color:#8a93b4">Respondiendo</small></div></div>
                    <div class="chat-body" style="min-height:0">
                        <div class="bubble user">¿Hacen envíos a Mendoza?</div>
                        <div class="bubble bot">Sí, enviamos a todo el país. A Mendoza llega en 3 a 5 días hábiles. ¿Querés que te pase el costo según tu código postal?</div>
                        <div class="typing bubble bot" style="width:max-content"><i></i><i></i><i></i></div>
                    </div>
                </div>
                <div class="wf-col">
                    <div class="node">${'<span class="ico">' + ic('wa') + '</span>'}<div><b>Mensaje entrante</b><small>whatsapp</small></div></div>
                    <div class="node"><span class="ico">${ic('spark')}</span><div><b>Agente IA</b><small>entiende y responde</small></div></div>
                    <div class="node"><span class="ico">${ic('db')}</span><div><b>CRM</b><small>registra el contacto</small></div></div>
                    <div class="node"><span class="ico">${ic('users')}</span><div><b>Tu equipo</b><small>recibe el caso</small></div></div>
                </div>
            </div>
            <div class="cap-foot"><a href="#/ia" class="link">Explorar soluciones de IA ${arrow}</a><span class="idx">LLM · RAG · APIs</span></div>
        </article>`;

    // ponytail: one phone pair reused by home bento and /desarrollo
    const appPhones = () => `
        <div class="apps" aria-hidden="true">
            <div class="ap ap-app">
                <div class="ap-status"><b>9:41</b><span><i></i><i></i><i></i></span></div>
                <div class="ap-head"><div><small>Atelier</small><b>Hola, Valentina</b></div><span class="ap-av">VS</span></div>
                <div class="ap-track">
                    <div class="ap-track-h"><b>Pedido #1048</b><em>En camino</em></div>
                    <div class="ap-steps"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div>
                    <small>Llega mañana entre 10 y 14 h</small>
                </div>
                <b class="ap-sec">Para vos</b>
                <div class="ap-prods">
                    <div><span class="ap-ph"></span><b>Billetera clásica</b><small>$18.900</small></div>
                    <div><span class="ap-ph b"></span><b>Cinturón trenzado</b><small>$22.500</small></div>
                </div>
                <div class="ap-tabs"><span class="on">${ic('layout')}Inicio</span><span>${ic('search')}Buscar</span><span>${ic('cart')}Carrito</span><span>${ic('user')}Perfil</span></div>
            </div>
            <div class="ap ap-lock">
                <div class="ap-status"><b></b><span><i></i><i></i><i></i></span></div>
                <div class="ap-clock">9:41</div>
                <div class="ap-noti"><span class="ap-ico">A</span><div><p><b>Atelier</b><small>ahora</small></p><b>Tu pedido está en camino</b><span>Llega mañana entre 10 y 14 h. Seguilo desde la app.</span></div></div>
                <div class="ap-noti"><span class="ap-ico">A</span><div><p><b>Atelier</b><small>hace 2 h</small></p><b>Volvió la cartera tabaco</b><span>Quedan pocas unidades.</span></div></div>
            </div>
        </div>`;

    const bento = () => `
        <div class="bento">
            <article class="bx b1 rv">
                <div class="b1-copy"><span class="idx">01 — PRESENCIA</span><h3>Presencia digital profesional</h3><p>Un sitio que explica qué hacés, genera confianza y lleva a tus clientes a contactarte, desde cualquier dispositivo.</p></div>
                <div class="devices" aria-hidden="true">
                    <div class="dv dv-desk">
                        <div class="dv-nav"><b>Norte Estudio</b><span>Proyectos</span><span>Servicios</span><span>Contacto</span></div>
                        <div class="dv-hero"><div><small>ARQUITECTURA E INTERIORES</small><h4>Espacios pensados para vivir mejor.</h4><p>Diseñamos casas, locales y oficinas en La Serena y alrededores.</p><span class="dv-btn">Pedir una visita</span></div><div class="dv-img"></div></div>
                    </div>
                    <div class="dv dv-tab">
                        <div class="gsearch">${ic('search')} norte estudio arquitectura</div>
                        <b class="gname">Norte Estudio</b>
                        <span class="grate">4,9 <i>★★★★★</i> (38)</span>
                        <small>Estudio de arquitectura · La Serena</small>
                        <small><em>Abierto</em> · Cierra a las 19:00</small>
                        <div class="gacts"><span>${ic('globe')}Sitio web</span><span>${ic('pin')}Cómo llegar</span><span>${ic('phone')}Llamar</span></div>
                    </div>
                    <div class="dv dv-phone">
                        <div class="dv-nav"><b>Norte</b><span class="menu"></span></div>
                        <div class="dv-img sm"></div>
                        <h4>Espacios pensados para vivir mejor.</h4>
                        <span class="dv-btn wa">${ic('wa')}WhatsApp</span>
                    </div>
                </div>
            </article>
            <article class="bx b2 rv" style="--i:1"><span class="idx">02</span><h3>Comercio electrónico</h3><p>Tiendas online con catálogo, pagos y gestión de pedidos, listas para vender todos los días.</p>
                <div class="viz" aria-hidden="true">
                    <div class="product"><div class="ph"></div><div><b>Cartera de cuero</b><small>Color tabaco · Stock disponible</small><div class="steps-mini"><i class="on"></i><i class="on"></i><i></i></div></div></div>
                    <div class="cart"><span>${ic('cart')} 2 productos</span><span>Finalizar compra ${ic('arrow')}</span></div>
                </div></article>
            <article class="bx b3 rv"><span class="idx">03</span><h3>Aplicaciones y sistemas de gestión</h3><p>Paneles y herramientas internas que ordenan tu operación y te dan visibilidad.</p>
                <div class="viz tbl" aria-hidden="true">
                    <div><span>Cliente</span><span>Etapa</span><span>Estado</span></div>
                    <div><span>Ferretería Sur</span><span>Propuesta</span><span class="st">Abierto</span></div>
                    <div><span>Clínica Andes</span><span>Instalación</span><span class="st ok">Activo</span></div>
                    <div><span>Café Molino</span><span>Soporte</span><span class="st ok">Activo</span></div>
                </div></article>
            <article class="bx b4 rv" style="--i:1"><span class="idx">04</span><h3>Atención inteligente al cliente</h3><p>Respuestas inmediatas a cualquier hora, y derivación a tu equipo cuando hace falta una persona.</p>
                <div class="viz thread" aria-hidden="true">
                    <div class="bubble user">Necesito cambiar la dirección de entrega.</div>
                    <div class="bubble bot" style="background:#1b2340;border-color:var(--line-dark);color:#dfe3f3">Puedo ayudarte. Tu pedido todavía no salió, así que podemos modificarla. ¿Cuál es la nueva dirección?</div>
                    <div class="handoff">derivación disponible a un agente humano</div>
                </div></article>
            <article class="bx b5 rv"><span class="idx">05</span><h3>Automatización de tareas</h3><p>Procesos repetitivos que se ejecutan solos: menos carga operativa y menos errores.</p>
                <div class="viz auto" aria-hidden="true">
                    <div class="done">Nuevo formulario recibido<small>trigger · sitio web</small></div>
                    <div class="done">Datos validados y clasificados<small>agente IA</small></div>
                    <div class="done">Presupuesto generado en PDF<small>documento</small></div>
                    <div>Enviado al cliente por correo<small>pendiente · 1 s</small></div>
                </div></article>
            <article class="bx b6 rv" style="--i:1"><span class="idx">06</span><h3>Integración de herramientas</h3><p>Conectamos las plataformas que ya usás para que la información fluya sin cargas manuales.</p>
                <div class="viz hub" aria-hidden="true">
                    <svg class="lines" viewBox="0 0 100 100" preserveAspectRatio="none">${[[14, 22], [86, 22], [8, 78], [92, 78], [50, 6], [50, 96]].map(([x, y]) => `<path class="flow" d="M50 50 L${x} ${y}" stroke="rgba(255,255,255,.4)" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
                    ${[['WhatsApp', 14, 22], ['CRM', 86, 22], ['Planillas', 8, 78], ['Pagos', 92, 78], ['Correo', 50, 6], ['ERP', 50, 96]].map(([t, x, y]) => `<span class="sat" style="left:${x}%;top:${y}%">${t}</span>`).join('')}
                    <span class="core">${logoMark()}</span>
                </div></article>
            <article class="bx b7 rv">
                ${appPhones()}
                <div class="b1-copy"><span class="idx">07 — APPS MÓVILES</span><h3>Aplicaciones móviles</h3><p>Apps para iOS y Android que tus clientes llevan en el bolsillo: compras, reservas, seguimiento de pedidos y notificaciones al instante.</p><div class="ap-chips"><span>iOS</span><span>Android</span><span>Notificaciones push</span><span>Pagos en la app</span></div></div>
            </article>
        </div>`;

    const THREADS = [
        { who: 'Mariana G.', ch: 'wa', time: '09:41', last: '¿Tienen turnos para este jueves?', msgs: [['user', 'Hola, ¿tienen turnos para este jueves?'], ['bot', 'Hola Mariana. El jueves hay disponibilidad a las 10:30 y a las 16:00. ¿Cuál te queda mejor?', 'Base de conocimiento · Agenda'], ['user', 'A las 16 está perfecto'], ['bot', 'Listo, te reservé el jueves a las 16:00. Te llega un recordatorio el día anterior.', 'Acción · Crear turno']] },
        { who: 'Carlos R.', ch: 'globe', time: '09:28', last: 'Quiero saber los medios de pago', msgs: [['user', '¿Qué medios de pago aceptan?'], ['bot', 'Aceptamos tarjetas de crédito y débito, transferencia bancaria y pagos con billetera virtual.', 'Base de conocimiento · Pagos'], ['user', '¿Puedo pagar en cuotas?'], ['bot', 'Sí, con tarjeta de crédito. Las cuotas disponibles dependen del banco emisor.', 'Base de conocimiento · Pagos']] },
        { who: 'Lucía P.', ch: 'ig', time: '08:57', last: 'Gracias, ¡muy clara la info!', msgs: [['user', '¿Hacen envíos al interior?'], ['bot', 'Sí, enviamos a todo el país. Te puedo calcular el costo con tu código postal.', 'Base de conocimiento · Envíos'], ['user', 'Gracias, ¡muy clara la info!']] },
    ];
    const threadHtml = (t) => t.msgs.map(([f, m, s]) => `<div class="bubble ${f} msg-in">${m}</div>${s ? `<div class="src">${ic('book')} ${s}</div>` : ''}`).join('');

    const deviSection = () => `
        <section class="section dark devi" id="devi">
            <div class="grid-lines" aria-hidden="true"></div>
            <div class="wrap" style="position:relative">
                <div class="devi-head">
                    <span class="label rv">04 — Un producto de Devanthos</span>
                    <h2 class="display h2 split">${split('Conocé Devi One. Una nueva forma de conectar con tus clientes.')}</h2>
                    <div class="side rv" style="--i:2">
                        <p class="lead">Centralizá conversaciones, automatizá respuestas y creá asistentes inteligentes adaptados a tu negocio.</p>
                        <div class="ctas">
                            <a href="#/ia" class="btn btn-primary mag">Descubrir Devi One ${arrow}</a>
                            <a href="#/demo" class="btn btn-ghost mag">Conocer sus posibilidades</a>
                        </div>
                    </div>
                </div>
                <div class="dash-wrap rv">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:12px;flex-wrap:wrap">
                        <span class="preview-tag">${ic('info', '')} Vista previa de diseño · interfaz conceptual</span>
                        <span class="idx" style="color:#6f7aa3">devi.one / bandeja</span>
                    </div>
                    <div class="win">
                        <div class="win-bar"><div class="dots"><i></i><i></i><i></i></div><div class="url" style="background:#0e1428;border-color:var(--line-dark);color:#6f7aa3">app.devi.one</div></div>
                        <div class="dash">
                            <aside class="dash-side">
                                <div class="wsp"><i>${logoMark()}</i>Devi One</div>
                                <a class="on" href="javascript:void 0">${ic('inbox')} Bandeja <em>12</em></a>
                                <a href="javascript:void 0">${ic('spark')} Agentes</a>
                                <a href="javascript:void 0">${ic('msg')} Canales</a>
                                <a href="javascript:void 0">${ic('book')} Conocimiento</a>
                                <a href="javascript:void 0">${ic('flow')} Automatizaciones</a>
                                <a href="javascript:void 0">${ic('chart')} Analítica</a>
                                <span class="grp">Canales</span>
                                <a href="javascript:void 0">${ic('wa')} WhatsApp</a>
                                <a href="javascript:void 0">${ic('globe')} Sitio web</a>
                                <a href="javascript:void 0">${ic('ig')} Instagram</a>
                            </aside>
                            <div class="dash-list">
                                <div class="top"><b>Conversaciones</b><div class="tabs-mini"><span class="on">Abiertas</span><span>Asignadas</span><span>Resueltas</span></div></div>
                                ${THREADS.map((t, i) => `<div class="conv ${i === 0 ? 'on' : ''}" data-thread="${i}" tabindex="0" role="button" aria-label="Abrir conversación de ${t.who}"><span class="pfp">${t.who[0]}</span><div style="min-width:0"><b>${t.who}</b><p><span class="ch-ico">${ic(t.ch)}</span>${t.last}</p></div><small>${t.time}</small></div>`).join('')}
                                <div class="conv"><span class="pfp" style="background:#20294b">+</span><div><b style="color:#7b86ad">9 conversaciones más</b><p>Resueltas por el asistente</p></div><small></small></div>
                            </div>
                            <div class="dash-main">
                                <div class="top"><b id="thread-name">${THREADS[0].who}</b><span class="chip"><span class="dot"></span>Asistente activo</span></div>
                                <div class="msgs" id="thread">${threadHtml(THREADS[0])}</div>
                                <div class="compose"><span>Intervenir en la conversación…</span>${ic('send')}</div>
                            </div>
                            <aside class="dash-aside">
                                <div><h5>Agente</h5><div class="kv"><div><span>Nombre</span><span>Asistente de reservas</span></div><div><span>Tono</span><span>Cercano</span></div><div><span>Idioma</span><span>Español</span></div><div><span>Derivar a humano</span><span class="toggle"></span></div></div></div>
                                <div><h5>Conocimiento</h5><div class="kb"><div>${ic('file')} Preguntas frecuentes.pdf</div><div>${ic('file')} Políticas de envío</div><div>${ic('globe')} Sitio web</div></div></div>
                                <div><h5>Actividad · 7 días</h5><svg class="spark" viewBox="0 0 200 48" preserveAspectRatio="none"><path d="M0 40 L28 32 L57 35 L85 22 L114 26 L142 14 L171 18 L200 8" fill="none" stroke="#6378CE" stroke-width="1.5" vector-effect="non-scaling-stroke"/><path d="M0 40 L28 32 L57 35 L85 22 L114 26 L142 14 L171 18 L200 8 V48 H0Z" fill="rgba(99,120,206,.12)"/></svg><small class="idx" style="color:#6f7aa3">Datos ilustrativos</small></div>
                            </aside>
                        </div>
                    </div>
                    <div class="devi-float" aria-hidden="true">
                        <div class="win chat-win">
                            <div class="chat-head"><span class="avatar">${ic('spark')}</span><div><b>Asistente · Sitio web</b><small>En línea</small></div></div>
                            <div class="chat-body" style="min-height:0">
                                <div class="bubble user">¿Puedo cambiar mi turno del viernes?</div>
                                <div class="bubble bot">Claro. Tengo lugar el lunes 10:00 o el martes 15:30. ¿Te sirve alguno?</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="devi-note">
                    ${[['Bandeja unificada', 'Todas las conversaciones de tus canales en un solo lugar.'], ['Asistentes a medida', 'Entrenados con la información de tu negocio.'], ['Derivación a personas', 'Tu equipo interviene cuando la conversación lo necesita.'], ['Automatizaciones', 'Acciones conectadas a tus herramientas.']].map(([t, d], i) => `<div class="rv" style="--i:${i}"><b>${t}</b><p>${d}</p></div>`).join('')}
                </div>
                <p class="idx rv" style="margin-top:28px;color:#6f7aa3">Las pantallas muestran una vista conceptual del producto. Consultanos por las funcionalidades disponibles hoy.</p>
            </div>
        </section>`;

    const workSection = () => `
        <section class="section" id="proyectos"><div class="wrap">
            ${sh('05 — Proyectos seleccionados', 'Proyectos que convierten ideas en experiencias digitales.', 'Una selección de sitios que diseñamos y desarrollamos para negocios de turismo, gastronomía, educación e industria.')}
            <div class="work">
                ${PROJECTS.slice(0, 4).map((p, i) => `
                <article class="proj ${i % 2 ? 'flip' : ''}">
                    <a href="#/proyectos/${p.slug}" class="rv" style="display:contents">${mediaFor(p, i)}</a>
                    <div class="proj-info rv" style="--i:1">
                        <span class="label">${p.cat}</span>
                        <h3>${p.name}</h3>
                        <p class="muted">${p.desc}</p>
                        ${metaRows(p)}
                        <a href="#/proyectos/${p.slug}" class="link">Ver proyecto ${arrow}</a>
                    </div>
                </article>`).join('')}
            </div>
            <div class="rv" style="margin-top:var(--s-9);display:flex;justify-content:center"><a href="#/proyectos" class="btn btn-ghost mag">Ver todos los proyectos ${arrow}</a></div>
        </div></section>`;

    const demoSection = () => `
        <section class="section white" id="demo"><div class="wrap">
            ${sh('06 — Demostración interactiva', 'No te lo contamos. Te mostramos cómo funciona.', 'Elegí un escenario y mirá cómo un asistente resuelve conversaciones reales de un negocio.')}
            <div class="demo">
                <div class="demo-side">
                    <div class="scen" role="tablist" aria-label="Escenarios de demostración">
                        ${SCEN.map((s, i) => `<button role="tab" aria-selected="${i === 0}" aria-controls="demo-chat" data-scen="${i}"><span class="idx">0${i + 1}</span><span><b>${s.t}</b><small>${s.d}</small></span>${ic('arrow')}</button>`).join('')}
                    </div>
                    <button class="link" data-replay style="justify-self:start">${ic('refresh')} Reproducir de nuevo</button>
                </div>
                <div class="demo-stage rv">
                    <span class="demo-badge">Demostración · respuestas predefinidas</span>
                    <div class="win demo-win">
                        <div class="demo-chat">
                            <div class="chat-head"><span class="avatar">${ic('spark')}</span><div><b id="demo-name">Asistente</b><small>En línea</small></div></div>
                            <div class="chat-body" id="demo-chat" role="log" aria-live="polite"></div>
                            <div class="quick" id="demo-quick"></div>
                            <div class="chat-input"><span>Elegí una respuesta sugerida</span><i>${ic('send')}</i></div>
                        </div>
                        <aside class="demo-ctx" aria-label="Qué está haciendo el asistente">
                            <div><h5>Qué hace el asistente</h5><div class="ev" id="demo-ev"></div></div>
                            <div><h5>Conectado a</h5><div class="stack-strip" id="demo-tools"></div></div>
                        </aside>
                    </div>
                </div>
            </div>
        </div></section>`;

    const techSection = () => `
        <section class="section" id="tecnologia"><div class="wrap tech">
            <div class="tech-copy">
                <span class="label rv">08 — Tecnología</span>
                <h2 class="display h2 split">${split('Construimos con tecnología preparada para evolucionar.')}</h2>
                <p class="lead rv" style="--i:2">Elegimos herramientas probadas, con comunidades activas y buen soporte a largo plazo, para que tu solución pueda crecer sin empezar de cero.</p>
            </div>
            <div class="tech-grid rv">${TECH.map((t, i) => `<div><small>${String(i + 1).padStart(2, '0')}</small><span>${t}</span></div>`).join('')}</div>
        </div></section>`;

    const aboutArt = () => `
        <div class="about-art rv" aria-hidden="true">
            <svg viewBox="0 0 600 552" width="100%" height="100%" fill="none">
                <defs><pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse"><path class="about-grid" d="M24 0H0V24" stroke="#C9CFDC"/></pattern></defs>
                <rect width="600" height="552" fill="url(#g)"/>
                <g class="about-logo" transform="translate(170 130) scale(.56)" stroke="#384D9C" stroke-width="2.2">${LOGO_D.map((d) => `<path d="${d}"/>`).join('')}</g>
                <circle cx="313" cy="273" r="190" stroke="#E2E6EF" stroke-dasharray="3 7"/>
                <path class="about-ln" d="M313 60 V 20 M313 486 V 530 M100 273 H 40 M526 273 H 570" stroke="#384D9C" stroke-opacity=".6"/>
                <g class="about-lbl" font-family="IBM Plex Mono, monospace" font-size="12" fill="#6B7280" letter-spacing=".08em">
                    <text x="40" y="44">01 · DISEÑO</text><path d="M40 54 H150 L200 120" stroke="#6378CE" fill="none"/>
                    <text x="430" y="44">02 · INGENIERÍA</text><path d="M560 54 H450 L410 120" stroke="#6378CE" fill="none"/>
                    <text x="40" y="520">03 · INTELIGENCIA ARTIFICIAL</text><path d="M40 500 H190 L240 430" stroke="#6378CE" fill="none"/>
                </g>
                <g transform="translate(424 410)"><rect width="140" height="64" rx="8" fill="#fff" stroke="#E2E6EF"/><text x="14" y="26" font-family="IBM Plex Sans" font-size="13" fill="#111318">Tu negocio</text><text x="14" y="46" font-family="IBM Plex Mono" font-size="10" fill="#6B7280">objetivos · procesos</text><circle cx="124" cy="20" r="4" fill="#2F9E6E"/></g>
                <path class="flow about-ln" d="M424 442 C 380 442, 380 380, 360 360" stroke="#384D9C"/>
            </svg>
        </div>`;

    const aboutSection = () => `
        <section class="section white" id="nosotros"><div class="wrap about">
            ${aboutArt()}
            <div class="about-copy">
                <span class="label rv">09 — Nosotros</span>
                <h2 class="display h2 split">${split('Más que desarrollo. Un aliado tecnológico.')}</h2>
                <p class="lead rv" style="--i:2">En Devanthos combinamos diseño, ingeniería e inteligencia artificial para crear soluciones digitales que respondan a necesidades reales. Trabajamos junto a empresas y emprendedores que buscan evolucionar, optimizar sus procesos y construir nuevas oportunidades.</p>
                <div class="principles">
                    ${[['Cercanía', 'Hablás directamente con quienes diseñan y desarrollan tu proyecto.'], ['Claridad', 'Plazos, alcance y decisiones explicadas sin vueltas.'], ['Continuidad', 'Nos quedamos después del lanzamiento para que tu solución siga creciendo.']].map(([t, d], i) => `<div class="rv" style="--i:${i}"><span class="idx">0${i + 1}</span><b>${t}</b><p>${d}</p></div>`).join('')}
                </div>
                <a href="#/nosotros" class="link rv">Conocer al equipo ${arrow}</a>
            </div>
        </div></section>`;

    function home() {
        return `
        <section class="hero">
            <div class="hero-grid-bg" aria-hidden="true"></div>
            <div class="wrap grid12">
                <div class="hero-copy">
                    <span class="label rv">Estudio de desarrollo e inteligencia artificial</span>
                    <h1 class="display h1 split">${split('Desarrollamos tecnología que impulsa tu negocio.')}</h1>
                    <p class="lead rv" style="--i:4">Creamos experiencias web, software a medida y agentes de inteligencia artificial que conectan tu negocio con nuevas posibilidades.</p>
                    <div class="hero-ctas rv" style="--i:5">
                        <a href="#/contacto" class="btn btn-primary mag">Empezar un proyecto ${arrow}</a>
                        <a href="#/soluciones" class="btn btn-ghost mag">Explorar soluciones</a>
                    </div>
                    <div class="hero-meta rv" style="--i:6">
                        <div><b>Desarrollo web y software</b><span>Sitios, e‑commerce, apps y sistemas</span></div>
                        <div><b>IA y automatización</b><span>Chatbots, agentes e integraciones</span></div>
                    </div>
                </div>
                ${heroVisual()}
            </div>
        </section>

        <section class="section white" id="servicios"><div class="wrap">
            ${sh('02 — Especialidades', 'Dos especialidades. Infinitas posibilidades.', 'Dos áreas complementarias con la misma importancia: lo que tus clientes ven y lo que trabaja por vos detrás.')}
            <div class="caps">${capA()}${capB()}</div>
        </div></section>

        <section class="section" id="soluciones"><div class="wrap">
            ${sh('03 — Soluciones', 'Tecnología diseñada para resolver problemas reales.', 'Seis formas concretas en las que acompañamos a negocios a vender más, atender mejor y trabajar con menos fricción.')}
            ${bento()}
        </div></section>

        ${deviSection()}
        ${workSection()}
        ${demoSection()}
        ${processSection()}
        ${techSection()}
        ${aboutSection()}
        ${faqSection(FAQ_HOME)}
        ${ctaSection()}`;
    }

    /* ------------------------------------------------------------------ demo scenarios */
    const SCEN = [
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
                ['card', ['Running · talle 42', [['Ruta Pro', 'Asfalto'], ['Trail Norte', 'Montaña'], ['Daily Fit', 'Uso diario']]]],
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
    ];

    let demoRun = 0;
    const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
    async function playDemo(i) {
        const run = ++demoRun;
        const s = SCEN[i];
        const box = document.getElementById('demo-chat');
        if (!box) return;
        const ev = document.getElementById('demo-ev');
        const quick = document.getElementById('demo-quick');
        document.getElementById('demo-name').textContent = s.name;
        document.getElementById('demo-tools').innerHTML = s.tools.map((t) => `<span class="chip"><span class="dot"></span>${t}</span>`).join('');
        box.innerHTML = ''; ev.innerHTML = ''; quick.innerHTML = '';
        document.querySelectorAll('[data-scen]').forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.scen === i)));

        const add = (html) => { box.insertAdjacentHTML('beforeend', html); box.scrollTop = box.scrollHeight; };
        const addEv = (t) => ev.insertAdjacentHTML('beforeend', `<div>${ic('check')}<span>${t}</span></div>`);
        const botSay = async (html) => {
            add('<div class="typing bubble bot msg-in" style="width:max-content" data-typing><i></i><i></i><i></i></div>');
            await wait(900);
            if (run !== demoRun) return false;
            box.querySelector('[data-typing]')?.remove();
            add(html);
            return true;
        };

        for (const [kind, v] of s.script) {
            if (run !== demoRun) return;
            if (kind === 'user') { await wait(500); add(`<div class="bubble user msg-in">${v}</div>`); }
            else if (kind === 'ev') { await wait(250); addEv(v); }
            else if (kind === 'bot') { if (!(await botSay(`<div class="bubble bot msg-in">${v}</div>`))) return; }
            else if (kind === 'card') { if (!(await botSay(`<div class="card-bubble msg-in"><b style="font-weight:500">${v[0]}</b>${v[1].map(([a, b]) => `<div class="r"><span>${a}</span><span>${b}</span></div>`).join('')}</div>`))) return; }
            await wait(300);
        }
        if (run !== demoRun) return;
        quick.innerHTML = Object.keys(s.quick).map((q) => `<button>${q}</button>`).join('');
        quick.querySelectorAll('button').forEach((b) => b.addEventListener('click', async () => {
            const [reply, evt] = s.quick[b.textContent];
            quick.innerHTML = '';
            add(`<div class="bubble user msg-in">${b.textContent}</div>`);
            addEv(evt);
            await botSay(`<div class="bubble bot msg-in">${reply}</div>`);
        }));
    }

    async function playHeroChat() {
        const box = document.getElementById('hero-chat');
        if (!box) return;
        const lines = [['user', 'Hola, ¿puedo agendar una visita al estudio?'], ['bot', '¡Claro! Tengo disponibilidad el martes a las 10:00 o el jueves a las 17:30.'], ['user', 'El jueves me sirve.'], ['bot', 'Listo, quedó agendada para el jueves 17:30. Te envié la confirmación por correo.']];
        await wait(900);
        for (const [f, t] of lines) {
            if (!document.body.contains(box)) return;
            if (f === 'bot') {
                box.insertAdjacentHTML('beforeend', '<div class="typing bubble bot msg-in" style="width:max-content" data-typing><i></i><i></i><i></i></div>');
                await wait(1000);
                box.querySelector('[data-typing]')?.remove();
            }
            box.insertAdjacentHTML('beforeend', `<div class="bubble ${f} msg-in">${t}</div>`);
            await wait(f === 'user' ? 500 : 1100);
        }
    }

    /* ------------------------------------------------------------------ inner pages */
    const crumbs = (items) => `<nav class="crumbs rv" aria-label="Migas de pan"><a href="#/">Inicio</a>${items.map(([t, h]) => `<span>/</span>${h ? `<a href="${h}">${t}</a>` : `<span aria-current="page" style="color:var(--ink)">${t}</span>`}`).join('')}</nav>`;
    const capsGrid = (items) => `<div class="svc-caps">${items.map(([icn, t, d], i) => `<div class="svc-cap rv" style="--i:${i % 3}"><span class="ico">${ic(icn)}</span><span class="idx">0${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;
    const usesGrid = (items) => `<div class="uses">${items.map(([f, t, d], i) => `<div class="use rv" style="--i:${i}"><span class="for">${f}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;

    function pageDev() {
        return `
        <section class="page-hero"><div class="hero-grid-bg" aria-hidden="true"></div><div class="wrap" style="position:relative">
            ${crumbs([['Servicios', ''], ['Desarrollo web y software']])}
            <div class="grid12">
                <div class="ph-copy">
                    <span class="label rv">Servicio · Desarrollo</span>
                    <h1 class="display h1 split">${split('Software que crece con tu negocio.')}</h1>
                </div>
                <div class="ph-side">
                    <p class="lead rv" style="--i:3">Diseñamos y desarrollamos sitios, tiendas online, aplicaciones web y móviles, y sistemas a medida. Rápidos, seguros y fáciles de mantener.</p>
                    <div class="hero-ctas rv" style="--i:4"><a href="#/contacto" class="btn btn-primary mag">Empezar un proyecto ${arrow}</a><a href="#/proyectos" class="btn btn-ghost mag">Ver proyectos</a></div>
                </div>
                <div class="ph-visual dev-visual rv" aria-hidden="true">
                    <div class="win adm-win">
                        <div class="win-bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">panel.tuempresa.com/resumen</div></div>
                        <div class="adm">
                            <aside class="adm-side">
                                <div class="adm-brand"><i>A</i><div><b>Atelier</b><small>Panel de gestión</small></div></div>
                                <a class="on">${ic('layout')} Resumen</a>
                                <a>${ic('cart')} Pedidos <em>8</em></a>
                                <a>${ic('users')} Clientes</a>
                                <a>${ic('layers')} Productos</a>
                                <a>${ic('db')} Inventario</a>
                                <a>${ic('chart')} Reportes</a>
                                <a class="adm-set">${ic('sliders')} Configuración</a>
                                <div class="adm-user"><span>CR</span><div><b>Camila Reyes</b><small>Administradora</small></div></div>
                            </aside>
                            <div class="adm-main">
                                <div class="adm-top">
                                    <div><b>Resumen</b><small>Actualizado hace 2 min</small></div>
                                    <div class="adm-search">${ic('search')} Buscar pedidos, clientes…</div>
                                    <span class="adm-new">+ Nuevo pedido</span>
                                </div>
                                <div class="adm-kpis">
                                    ${[['Ventas del mes', '$4.820.000', '+12% vs. noviembre', 'up'], ['Pedidos', '186', '8 por preparar', ''], ['Clientes nuevos', '42', '+5 esta semana', 'up'], ['Ticket promedio', '$25.900', 'Últimos 30 días', '']].map(([l, v, d, c]) => `<div class="adm-kpi"><small>${l}</small><b>${v}</b><span class="${c}">${d}</span></div>`).join('')}
                                </div>
                                <div class="adm-grid">
                                    <div class="adm-card">
                                        <div class="adm-card-h"><b>Ventas por día</b><span class="adm-seg"><i class="on">Semana</i><i>Mes</i></span></div>
                                        <div class="adm-chart">
                                            <div class="adm-y"><span>$900k</span><span>$600k</span><span>$300k</span><span>0</span></div>
                                            <div class="adm-bars">${[['Lun', 48], ['Mar', 62], ['Mié', 55], ['Jue', 80], ['Vie', 92], ['Sáb', 70], ['Dom', 34]].map(([d, h], i) => `<div><i class="${i === 3 ? 'hi' : ''}" style="height:${h}%"></i><span>${d}</span></div>`).join('')}</div>
                                        </div>
                                    </div>
                                    <div class="adm-card">
                                        <div class="adm-card-h"><b>Stock bajo</b><span class="adm-link">Ver todo</span></div>
                                        ${[['Cartera de cuero tabaco', 3], ['Billetera clásica negra', 5], ['Cinturón trenzado', 6]].map(([n, q]) => `<div class="adm-stock"><span>${n}</span><em>${q} u.</em></div>`).join('')}
                                    </div>
                                </div>
                                <div class="adm-card adm-table">
                                    <div class="adm-card-h"><b>Pedidos recientes</b><span class="adm-link">Ver pedidos</span></div>
                                    <div class="adm-tr adm-th"><span>Pedido</span><span>Cliente</span><span>Total</span><span>Estado</span></div>
                                    ${[['#1048', 'Valentina Soto', '$58.900', 'Pagado', 'ok'], ['#1047', 'Martín Rojas', '$23.500', 'Preparando', ''], ['#1046', 'Fernanda Díaz', '$112.000', 'Enviado', 'sent'], ['#1045', 'Ignacio Pérez', '$19.900', 'Pagado', 'ok']].map(([n, c, t, s, k]) => `<div class="adm-tr"><span class="mono">${n}</span><span>${c}</span><span>${t}</span><span><i class="st ${k}">${s}</i></span></div>`).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="win dark-win"><div class="win-bar"><div class="dots"><i></i><i></i><i></i></div><div class="url" style="background:#0e1428;border-color:var(--line-dark)">api/orders.ts</div></div>
<div class="code-win"><span class="c">// Endpoint tipado, validado y documentado</span>
<span class="k">export async function</span> <span class="t">POST</span>(req) {
  <span class="k">const</span> order = OrderSchema.<span class="t">parse</span>(
    <span class="k">await</span> req.<span class="t">json</span>()
  );
  <span class="k">const</span> saved = <span class="k">await</span> db.orders
    .<span class="t">insert</span>(order);
  <span class="k">await</span> notify.<span class="t">team</span>(<span class="s">'Nuevo pedido'</span>);
  <span class="k">return</span> Response.<span class="t">json</span>(saved);
}</div></div>
                </div>
            </div>
        </div></section>

        <section class="section white"><div class="wrap">
            ${sh('Capacidades', 'Lo que construimos.', 'Desde tu primer sitio hasta la plataforma que ordena toda tu operación.')}
            ${capsGrid([['globe', 'Sitios web corporativos', 'Sitios rápidos, accesibles y optimizados para buscadores, que presentan tu negocio con claridad.'], ['cart', 'Tiendas online', 'Catálogo, carrito, pagos y gestión de pedidos integrados con tu operación.'], ['phone', 'Aplicaciones móviles', 'Apps para iOS y Android con notificaciones, pagos y acceso a tus clientes desde el bolsillo.'], ['layout', 'Aplicaciones web y SaaS', 'Herramientas y productos digitales con usuarios, planes y paneles de administración.'], ['code', 'Software a medida', 'Sistemas de gestión pensados para cómo trabaja tu empresa, no al revés.'], ['plug', 'Integraciones y APIs', 'Conectamos tus sistemas, pasarelas de pago, CRMs y servicios externos.']])}
        </div></section>

        <section class="section"><div class="wrap app-split">
            <div>
                ${sh('Aplicaciones móviles', 'Tu negocio, en el bolsillo de tus clientes.', 'Diseñamos y desarrollamos apps para iOS y Android, conectadas a tu sitio, tu tienda o tu sistema de gestión.')}
                <ul class="principles rv">${[['Una sola base de código', 'Una app para iOS y Android, más rápida de construir y de mantener.'], ['Notificaciones push', 'Avisos de pedidos, turnos y novedades que llegan al instante.'], ['Pagos y cuentas de usuario', 'Registro, inicio de sesión y cobros dentro de la app.'], ['Publicación en las tiendas', 'Nos encargamos de subirla a App Store y Google Play.']].map(([t, d], k) => `<div><span class="idx">0${k + 1}</span><b>${t}</b><p>${d}</p></div>`).join('')}</ul>
            </div>
            <div class="app-stage rv">${appPhones()}</div>
        </div></section>

        <section class="section white"><div class="wrap">
            ${sh('Casos de uso', 'Problemas concretos, soluciones a medida.')}
            ${usesGrid([['Para comercios', 'Vender online sin depender de terceros', 'Una tienda propia con tu marca, conectada a tu stock y a tus medios de pago.'], ['Para empresas de servicios', 'Recibir y ordenar consultas', 'Formularios inteligentes, agenda online y un panel para seguir cada oportunidad.'], ['Para equipos en crecimiento', 'Dejar atrás las planillas', 'Un sistema propio que centraliza clientes, pedidos y reportes en un solo lugar.']])}
        </div></section>

        ${processSection('Proceso', true)}
        ${faqSection([FAQ_HOME[0], FAQ_HOME[1], FAQ_HOME[4], FAQ_HOME[5]])}
        ${ctaSection()}`;
    }

    function pageIA() {
        return `
        <section class="page-hero dark" style="padding-bottom:var(--section)"><div class="wrap">
            <nav class="crumbs rv" style="color:#7b86ad" aria-label="Migas de pan"><a href="#/">Inicio</a><span>/</span><span>Servicios</span><span>/</span><span style="color:#fff">Chatbots e inteligencia artificial</span></nav>
            <div class="grid12">
                <div class="ph-copy">
                    <span class="label rv">Servicio · Inteligencia artificial</span>
                    <h1 class="display h1 split" style="color:#fff">${split('Asistentes que conocen tu negocio.')}</h1>
                </div>
                <div class="ph-side">
                    <p class="lead rv" style="--i:3">Diseñamos chatbots y agentes de IA que responden consultas, ejecutan tareas y se conectan con tus sistemas, en los canales donde ya están tus clientes.</p>
                    <div class="hero-ctas rv" style="--i:4"><a href="#/contacto" class="btn btn-primary mag">Quiero un asistente ${arrow}</a><a href="#/demo" class="btn btn-ghost mag">Ver demostración</a></div>
                </div>
                <div class="ph-visual rv" aria-hidden="true">
                    <svg viewBox="0 0 1200 220" width="100%" fill="none" style="display:block">
                        ${[['Mensaje', 'WhatsApp · Web', 40], ['Entiende', 'Intención y contexto', 330], ['Consulta', 'Tu información', 620], ['Resuelve', 'Responde o actúa', 910]].map(([t, s, x], i) => `
                        <g transform="translate(${x} 60)"><rect width="250" height="100" rx="12" fill="#141b33" stroke="rgba(255,255,255,.1)"/><text x="22" y="42" fill="#fff" font-family="Cocogoose" font-size="20">${t}</text><text x="22" y="70" fill="#8a93b4" font-family="IBM Plex Mono" font-size="12">${s}</text><text x="214" y="34" fill="#6378CE" font-family="IBM Plex Mono" font-size="12">0${i + 1}</text></g>
                        ${i < 3 ? `<path class="flow" d="M${x + 250} 110 H ${x + 290}" stroke="#6378CE" stroke-width="1.5"/>` : ''}`).join('')}
                    </svg>
                </div>
            </div>
        </div></section>

        <section class="section white"><div class="wrap">
            ${sh('Capacidades', 'Lo que puede hacer tu asistente.', 'Cada asistente se diseña a partir de tus procesos y tu información, con reglas claras sobre qué resuelve y cuándo deriva.')}
            ${capsGrid([['spark', 'Chatbots con IA', 'Respuestas en lenguaje natural basadas en la información de tu negocio.'], ['msg', 'Agentes conversacionales', 'Asistentes que guían, consultan datos y completan tareas en una conversación.'], ['users', 'Atención automatizada', 'Disponibilidad todo el día y derivación a tu equipo con todo el contexto.'], ['wa', 'Integración con WhatsApp', 'Conexión con WhatsApp Business mediante la API oficial, además de tu sitio web.'], ['flow', 'Automatización de procesos', 'Flujos que registran, notifican y generan documentos sin intervención manual.'], ['db', 'Integración empresarial', 'Conexión con CRMs, agendas, catálogos y sistemas propios.']])}
        </div></section>

        ${demoSection()}

        <section class="section"><div class="wrap">
            ${sh('Casos de uso', 'Dónde un asistente marca la diferencia.')}
            ${usesGrid([['Atención al cliente', 'Responder lo frecuente, al instante', 'Horarios, envíos, pagos, estado de pedidos: el asistente resuelve y tu equipo se enfoca en lo importante.'], ['Ventas', 'No perder oportunidades', 'Califica consultas, recomienda productos y registra a cada potencial cliente en tu CRM.'], ['Operaciones', 'Menos tareas repetitivas', 'Turnos, reservas y seguimientos que se gestionan solos y quedan registrados.']])}
        </div></section>

        ${processSection('Proceso', true)}
        ${faqSection([FAQ_HOME[2], FAQ_HOME[3], FAQ_HOME[4], FAQ_HOME[5]])}
        ${ctaSection()}`;
    }

    function pageWork() {
        const cats = ['Todos', ...new Set(PROJECTS.map((p) => p.cat))];
        return `
        <section class="page-hero"><div class="wrap">
            ${crumbs([['Proyectos']])}
            <div class="grid12">
                <div class="ph-copy"><span class="label rv">Portfolio</span><h1 class="display h1 split">${split('Proyectos que convierten ideas en experiencias digitales.')}</h1></div>
                <div class="ph-side"><p class="lead rv" style="--i:3">Sitios que diseñamos y desarrollamos para negocios de distintas industrias, principalmente de Chile y Argentina.</p></div>
            </div>
        </div></section>
        <section class="section" style="padding-top:0"><div class="wrap">
            <div class="filters" role="group" aria-label="Filtrar por categoría">${cats.map((c, i) => `<button aria-pressed="${i === 0}" data-filter="${c}">${c}</button>`).join('')}</div>
            <div class="pgrid">${PROJECTS.map((p, i) => `
                <a href="#/proyectos/${p.slug}" class="pcard rv" data-cat="${p.cat}">
                    ${mediaFor(p, i)}
                    <div class="row"><h3>${p.name}</h3><span class="idx">${p.ind}</span></div>
                    <p class="muted" style="font-size:var(--t-sm);max-width:52ch">${p.desc}</p>
                </a>`).join('')}</div>
        </div></section>
        ${ctaSection()}`;
    }

    function pageCase(slug) {
        const i = PROJECTS.findIndex((p) => p.slug === slug);
        if (i < 0) return pageWork();
        const p = PROJECTS[i];
        const next = PROJECTS[(i + 1) % PROJECTS.length];
        return `
        <section class="page-hero" style="padding-bottom:var(--s-7)"><div class="wrap">
            ${crumbs([['Proyectos', '#/proyectos'], [p.name]])}
            <div class="grid12">
                <div class="ph-copy"><span class="label rv">${p.cat}</span><h1 class="display h1 split">${split(p.name)}</h1></div>
                <div class="ph-side"><p class="lead rv" style="--i:3">${p.desc}</p></div>
            </div>
        </div></section>
        <section><div class="wrap"><div class="case-hero-img rv" style="--c:${p.c}"><img src="${IMG}/gallery/${p.img}_1x_shots_so.avif" alt="Sitio web de ${p.name}" /></div></div></section>
        <section class="section"><div class="wrap case-body">
            <aside class="case-meta rv">${metaRows(p)}<div style="margin-top:var(--s-5)"><a href="#/contacto" class="btn btn-dark btn-sm mag">Quiero algo similar ${arrow}</a></div></aside>
            <div class="case-text">
                <section class="rv"><span class="label">Contexto</span><p>${p.name} es un negocio del rubro ${p.ind.toLowerCase()}${p.loc !== '—' ? ` ubicado en ${p.loc}` : ''}. Necesitaba una presencia digital que presentara su propuesta con claridad y facilitara el contacto con nuevos clientes.</p></section>
                <section class="rv"><span class="label">Lo que hicimos</span>
                    <ul class="principles" style="margin-top:0">${['Estructura de contenidos y navegación', 'Diseño visual alineado a la identidad del negocio', 'Desarrollo responsive para móvil, tablet y escritorio', 'Optimización de velocidad y SEO técnico'].map((x, k) => `<div><span class="idx">0${k + 1}</span><b>${x}</b></div>`).join('')}</ul>
                </section>
                <div class="todo rv">${ic('info')}<span><b style="color:var(--ink);font-weight:500">Plantilla de caso de estudio.</b> El desafío, las decisiones de diseño y los resultados se completan junto al cliente antes de publicar. No mostramos métricas que no estén verificadas.</span></div>
            </div>
        </div></section>
        <section><div class="wrap"><a href="#/proyectos/${next.slug}" class="next-proj"><div><span class="idx">Próximo proyecto</span><h3>${next.name}</h3></div><span class="btn btn-ghost">${arrow}</span></a></div></section>
        ${ctaSection()}`;
    }

    function pageAbout() {
        const team = [['juan-morales', 'Juan Morales', 'Programador Full Stack · CEO'], ['santiago-fernandez', 'Santiago Fernández Salinas', 'Account Manager · Business Developer'], ['pablo-valdebenito', 'Pablo Valdebenito', 'Producción audiovisual y marketing digital'], ['julian-peruzzi', 'Julian Peruzzi', 'Programador Full Stack · Account Manager']];
        return `
        <section class="page-hero"><div class="wrap">
            ${crumbs([['Nosotros']])}
            <div class="grid12">
                <div class="ph-copy"><span class="label rv">Nosotros</span><h1 class="display h1 split">${split('Más que desarrollo. Un aliado tecnológico.')}</h1></div>
                <div class="ph-side"><p class="lead rv" style="--i:3">Somos un estudio independiente que combina diseño, ingeniería e inteligencia artificial. Trabajamos de forma remota, cerca de cada cliente.</p></div>
            </div>
        </div></section>
        <section class="section white"><div class="wrap grid12">
            <span class="label rv" style="grid-column:1/span 3">Manifiesto</span>
            <p class="manifesto rv" style="grid-column:4/-1">Creemos que la buena tecnología <span>no se nota:</span> se siente en un cliente bien atendido, en una tarea que ya no hay que hacer a mano, <span>en un negocio que puede crecer</span> sin trabarse.</p>
        </div></section>
        <section class="section"><div class="wrap">
            ${sh('Equipo', 'Las personas detrás de cada proyecto.')}
            <div class="team">${team.map(([f, n, r], i) => `<div class="member rv" style="--i:${i}"><div class="ph"><img src="${IMG}/team/${f}.avif" alt="${n}" loading="lazy" /></div><b>${n}</b><small>${r}</small></div>`).join('')}</div>
        </div></section>
        ${aboutSection().replace('09 — Nosotros', 'Cómo trabajamos').replace('<a href="#/nosotros" class="link rv">Conocer al equipo ' + arrow + '</a>', '')}
        ${processSection('Proceso')}
        ${ctaSection()}`;
    }

    function pageContact() {
        return `
        <section class="page-hero" style="padding-bottom:var(--s-7)"><div class="wrap">
            ${crumbs([['Contacto']])}
            <div class="grid12"><div class="ph-copy"><span class="label rv">Contacto</span><h1 class="display h1 split">${split('Contanos qué necesitás.')}</h1></div>
            <div class="ph-side"><p class="lead rv" style="--i:3">Respondemos cada consulta personalmente. Cuanto más nos cuentes, mejor podemos orientarte desde la primera conversación.</p></div></div>
        </div></section>
        <section class="section" style="padding-top:var(--s-6)"><div class="wrap contact">
            <aside class="contact-side">
                <div class="contact-item rv"><span class="idx">Correo</span><a href="mailto:contacto@devanthos.com">contacto@devanthos.com</a></div>
                <div class="contact-item rv" style="--i:1"><span class="idx">WhatsApp</span><a href="${WA}" target="_blank" rel="noopener">Escribinos por WhatsApp</a></div>
                <div class="contact-item rv" style="--i:2"><span class="idx">Soporte</span><a href="mailto:soporte@devanthos.com">soporte@devanthos.com</a></div>
                <div class="rv" style="--i:3"><span class="idx">Qué pasa después</span><ul class="principles" style="margin-top:12px">${['Leemos tu consulta y te respondemos', 'Coordinamos una llamada para entender tu proyecto', 'Te enviamos una propuesta con alcance y etapas'].map((x, k) => `<div><span class="idx">0${k + 1}</span><b style="font-size:var(--t-sm)">${x}</b></div>`).join('')}</ul></div>
            </aside>
            <form class="contact-form rv" id="contact-form" novalidate>
                <div class="field"><label for="f-name">Nombre</label><input id="f-name" name="name" autocomplete="name" required /><span class="err" aria-live="polite"></span></div>
                <div class="field"><label for="f-email">Correo electrónico</label><input id="f-email" name="email" type="email" autocomplete="email" required /><span class="err" aria-live="polite"></span></div>
                <div class="field full"><label for="f-company">Empresa <small>(opcional)</small></label><input id="f-company" name="company" autocomplete="organization" /><span class="err"></span></div>
                <fieldset class="field full" data-group="service"><legend>Servicio de interés</legend>
                    <div class="opts">${['Desarrollo web', 'Software a medida', 'Chatbot con IA', 'Automatización', 'Devi One', 'Otro'].map((o) => `<label><input type="radio" name="service" value="${o}" /><span>${o}</span></label>`).join('')}</div>
                    <span class="err" aria-live="polite"></span></fieldset>
                <fieldset class="field full" data-group="budget"><legend>Presupuesto estimado <small style="color:var(--muted);font-weight:400">(USD)</small></legend>
                    <div class="opts">${['Menos de 1.000', '1.000 – 3.000', '3.000 – 8.000', 'Más de 8.000', 'A definir'].map((o) => `<label><input type="radio" name="budget" value="${o}" /><span>${o}</span></label>`).join('')}</div>
                    <span class="err" aria-live="polite"></span></fieldset>
                <div class="field full"><label for="f-desc">Descripción del proyecto</label><textarea id="f-desc" name="desc" placeholder="¿Qué querés lograr? ¿Tenés plazos o herramientas que ya usás?" required></textarea><span class="err" aria-live="polite"></span></div>
                <div class="form-foot"><span class="idx">Respondemos en horario laboral.</span><button class="btn btn-primary mag" type="submit">Enviar consulta ${arrow}</button></div>
            </form>
        </div></section>`;
    }

    function pageSystem() {
        const colors = [['--brand', '#384D9C', 'Primario'], ['--navy', '#10162B', 'Navy profundo'], ['--ink', '#111318', 'Texto'], ['--brand-2', '#6378CE', 'Secundario'], ['--bg', '#F7F8FC', 'Fondo'], ['--white', '#FFFFFF', 'Superficie'], ['--muted', '#6B7280', 'Texto secundario'], ['--line', '#E2E6EF', 'Bordes']];
        return `
        <section class="page-hero"><div class="wrap">${crumbs([['Sistema de diseño']])}<span class="label rv">Tokens · v1</span><h1 class="display h1 split" style="margin-top:20px">${split('Sistema de diseño.')}</h1></div></section>
        <section class="section white"><div class="wrap">
            ${sh('Color', 'Paleta')}
            <div class="ds-sw">${colors.map(([v, h, n]) => `<div class="sw rv"><div style="background:${h}"></div><p><b style="font-family:var(--f-body);font-weight:500">${n}</b><br>${v}<br>${h}</p></div>`).join('')}</div>
        </div></section>
        <section class="section"><div class="wrap">
            ${sh('Tipografía', 'Cocogoose + IBM Plex')}
            ${[['Mega / --t-mega', '<span class="display" style="font-size:var(--t-mega);line-height:.95">Aa</span>'], ['H1 / --t-h1', '<span class="display h1">Tecnología que impulsa</span>'], ['H2 / --t-h2', '<span class="display h2">Dos especialidades</span>'], ['H3 / --t-h3', '<span class="h3">Desarrollo web y software</span>'], ['Lead / IBM Plex Sans 18', '<span class="lead">Creamos experiencias web, software a medida y agentes de IA.</span>'], ['Body / IBM Plex Sans 16', '<span>Texto de lectura con interlineado cómodo.</span>'], ['Label / IBM Plex Mono 12', '<span class="label">Etiqueta técnica</span>']].map(([k, v]) => `<div class="ds-row rv"><span class="idx">${k}</span>${v}</div>`).join('')}
        </div></section>
        <section class="section white"><div class="wrap">
            ${sh('Espaciado, forma y movimiento', 'Tokens')}
            <div class="ds-row"><span class="idx">Espaciado (base 4)</span><div style="display:flex;align-items:end;gap:12px;flex-wrap:wrap">${[4, 8, 12, 16, 24, 32, 48, 64, 96, 128].map((s) => `<div style="display:grid;gap:6px;justify-items:center"><i style="width:${s / 2}px;height:${s / 2}px;background:var(--brand);display:block;border-radius:2px"></i><span class="idx">${s}</span></div>`).join('')}</div></div>
            <div class="ds-row"><span class="idx">Radios</span><div style="display:flex;gap:16px">${[4, 8, 12, 16].map((r) => `<div style="width:64px;height:64px;border:1px solid var(--line);background:var(--bg);border-radius:${r}px;display:grid;place-items:center" class="idx">${r}</div>`).join('')}</div></div>
            <div class="ds-row"><span class="idx">Movimiento</span><div class="kv mono" style="font-size:13px;max-width:520px"><div><span class="muted">--ease</span><span>cubic-bezier(.2,.7,.1,1)</span></div><div><span class="muted">--d-1 / --d-2</span><span>160ms / 320ms · hover, estados</span></div><div><span class="muted">--d-3 / --d-4</span><span>640ms / 960ms · entradas, reveals</span></div><div><span class="muted">reduced motion</span><span>animaciones desactivadas</span></div></div></div>
            <div class="ds-row"><span class="idx">Botones</span><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-primary">Primario ${arrow}</a><a class="btn btn-dark">Oscuro</a><a class="btn btn-ghost">Secundario</a><a class="link">Enlace ${arrow}</a></div></div>
            <div class="ds-row"><span class="idx">Chips</span><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip"><span class="dot"></span>En línea</span><span class="chip">${ic('db')} CRM</span><span class="st">Abierto</span><span class="st ok">Activo</span></div></div>
        </div></section>`;
    }

    /* ------------------------------------------------------------------ router */
    const routes = {
        '/': home, '/desarrollo': pageDev, '/ia': pageIA, '/proyectos': pageWork,
        '/nosotros': pageAbout, '/contacto': pageContact, '/sistema': pageSystem,
    };
    const anchors = { '/devi': 'devi', '/demo': 'demo', '/soluciones': 'soluciones' };
    const TITLES = { '/desarrollo': 'Desarrollo web y software', '/ia': 'Chatbots e IA', '/proyectos': 'Proyectos', '/nosotros': 'Nosotros', '/contacto': 'Contacto', '/sistema': 'Sistema de diseño' };

    let current = null;
    function route() {
        const path = location.hash.replace(/^#/, '') || '/';
        closeMenu();
        // anchor routes scroll within the current page if possible, otherwise render home
        if (anchors[path]) {
            const id = anchors[path];
            if (!document.getElementById(id)) render(path === '/demo' && current === '/ia' ? '/ia' : '/');
            requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }));
            setActive(path);
            return;
        }
        const m = path.match(/^\/proyectos\/(.+)$/);
        render(m ? path : routes[path] ? path : '/', m?.[1]);
        window.scrollTo(0, 0);
    }

    function render(path, slug) {
        current = slug ? '/proyectos' : path;
        const main = document.getElementById('main');
        main.style.opacity = 0;
        main.innerHTML = slug ? pageCase(slug) : routes[path]();
        document.title = `${slug ? PROJECTS.find((p) => p.slug === slug)?.name + ' · ' : TITLES[path] ? TITLES[path] + ' · ' : ''}Devanthos`;
        requestAnimationFrame(() => { main.style.transition = reduce ? '' : 'opacity 400ms var(--ease)'; main.style.opacity = 1; });
        setActive(slug ? '#/proyectos' : path);
        initPage();
    }

    function setActive(path) {
        const h = path.startsWith('#') ? path : '#' + path;
        document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === h));
    }

    /* ------------------------------------------------------------------ behaviours */
    let io;
    function initPage() {
        io?.disconnect();
        io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        document.querySelectorAll('#main .rv, #main .split').forEach((el) => io.observe(el));

        // FAQ
        document.querySelectorAll('.qa > button').forEach((b) => b.addEventListener('click', () => {
            const qa = b.parentElement;
            const open = qa.dataset.open !== 'true';
            qa.dataset.open = open; b.setAttribute('aria-expanded', open);
        }));

        // Demo
        const scenBtns = document.querySelectorAll('[data-scen]');
        if (scenBtns.length) {
            let sel = 0;
            scenBtns.forEach((b) => b.addEventListener('click', () => { sel = +b.dataset.scen; playDemo(sel); }));
            document.querySelector('[data-replay]')?.addEventListener('click', () => playDemo(sel));
            // play when visible
            const stage = document.getElementById('demo-chat');
            const dio = new IntersectionObserver(([e]) => { if (e.isIntersecting) { playDemo(0); dio.disconnect(); } }, { threshold: 0.3 });
            dio.observe(stage);
        }

        // Devi threads
        document.querySelectorAll('[data-thread]').forEach((c) => {
            const open = () => {
                const t = THREADS[+c.dataset.thread];
                document.querySelectorAll('[data-thread]').forEach((x) => x.classList.toggle('on', x === c));
                document.getElementById('thread').innerHTML = threadHtml(t);
                document.getElementById('thread-name').textContent = t.who;
            };
            c.addEventListener('click', open);
            c.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open()));
        });

        // Project filters
        document.querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => {
            const f = b.dataset.filter;
            document.querySelectorAll('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
            document.querySelectorAll('.pcard').forEach((c) => c.classList.toggle('hide', f !== 'Todos' && c.dataset.cat !== f));
        }));

        // Contact form
        const form = document.getElementById('contact-form');
        if (form) initForm(form);

        playHeroChat();
        initMagnetic();
        initDotGrid();
        initGrain();
        onScroll();
    }

    function initForm(form) {
        const rules = {
            name: (v) => v.trim().length >= 2 || 'Ingresá tu nombre.',
            email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Ingresá un correo válido.',
            service: (v) => !!v || 'Elegí una opción.',
            budget: (v) => !!v || 'Elegí un rango aproximado.',
            desc: (v) => v.trim().length >= 20 || 'Contanos un poco más (mínimo 20 caracteres).',
        };
        const fieldOf = (n) => form.querySelector(`[name="${n}"]`).closest('.field');
        const check = (n) => {
            const v = new FormData(form).get(n) ?? '';
            const res = rules[n](v);
            const f = fieldOf(n);
            const bad = res !== true;
            f.toggleAttribute('data-err', bad);
            f.querySelector('.err').textContent = bad ? res : '';
            f.querySelectorAll('input,textarea').forEach((el) => el.setAttribute('aria-invalid', bad));
            return !bad;
        };
        Object.keys(rules).forEach((n) => form.querySelectorAll(`[name="${n}"]`).forEach((el) => {
            el.addEventListener('blur', () => fieldOf(n).hasAttribute('data-err') && check(n));
            el.addEventListener('change', () => check(n));
            el.addEventListener('input', () => fieldOf(n).hasAttribute('data-err') && check(n));
        }));
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const ok = Object.keys(rules).map(check).every(Boolean);
            if (!ok) { form.querySelector('[data-err] input, [data-err] textarea')?.focus(); return; }
            // ponytail: no backend in the prototype; production wires this to EmailJS like the current site.
            const name = new FormData(form).get('name').trim().split(' ')[0];
            form.innerHTML = `<div class="form-ok" role="status"><span class="chk">${ic('check')}</span><h2 class="h3">Gracias, ${name}.</h2><p class="muted">Recibimos tu consulta. Te vamos a escribir a la brevedad para coordinar una primera conversación.</p><a href="#/" class="link accent">Volver al inicio ${arrow}</a></div>`;
            form.querySelector('.form-ok').focus?.();
        });
    }

    function initMagnetic() {
        if (reduce || !fine) return;
        document.querySelectorAll('.mag').forEach((el) => {
            el.addEventListener('pointermove', (e) => {
                const r = el.getBoundingClientRect();
                const x = (e.clientX - r.left - r.width / 2) / r.width;
                const y = (e.clientY - r.top - r.height / 2) / r.height;
                el.style.transform = `translate(${x * 6}px, ${y * 5}px)`;
            });
            el.addEventListener('pointerleave', () => (el.style.transform = ''));
        });
    }

    // ponytail: vanilla port of React Bits "Dot Grid" — springy dots pushed by the cursor, click = shockwave.
    // Canvas 2D, ~1.5k dots; loop only runs while visible and something moves.
    function initDotGrid() {
        document.querySelectorAll('.hero-grid-bg').forEach((box) => {
            const cv = document.createElement('canvas');
            box.append(cv);
            const ctx = cv.getContext('2d');
            const host = box.parentElement;
            const GAP = 26, R = 1.3, RAD = 150, WAVE = 320;
            let dots = [], w = 0, h = 0, px = -1e4, py = -1e4, col = '', hi = '', run = false, vis = false;
            const colors = () => { const st = getComputedStyle(box); col = st.getPropertyValue('--dot').trim(); hi = st.getPropertyValue('--dot-hi').trim(); };
            const draw = () => {
                ctx.clearRect(0, 0, w, h);
                let moving = false;
                for (const d of dots) {
                    const dx = d.x + d.ox - px, dy = d.y + d.oy - py, dist = Math.hypot(dx, dy) || 1;
                    const near = dist < RAD;
                    if (near) { const f = (1 - dist / RAD) * 0.9; d.vx += (dx / dist) * f; d.vy += (dy / dist) * f; }
                    d.vx = (d.vx - d.ox * 0.06) * 0.86; d.vy = (d.vy - d.oy * 0.06) * 0.86;
                    d.ox += d.vx; d.oy += d.vy;
                    if (Math.abs(d.vx) + Math.abs(d.vy) + Math.abs(d.ox) + Math.abs(d.oy) > 0.05) moving = true;
                    ctx.fillStyle = near ? hi : col;
                    ctx.globalAlpha = near ? 0.35 + 0.65 * (1 - dist / RAD) : 1;
                    ctx.beginPath(); ctx.arc(d.x + d.ox, d.y + d.oy, near ? R * 1.5 : R, 0, 7); ctx.fill();
                }
                ctx.globalAlpha = 1;
                return moving;
            };
            const build = () => {
                const dpr = Math.min(devicePixelRatio, 2);
                w = box.clientWidth; h = box.clientHeight;
                cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                dots = [];
                for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push({ x, y, ox: 0, oy: 0, vx: 0, vy: 0 });
                colors(); draw();
            };
            const loop = () => {
                if (!box.isConnected || !vis) return (run = false);
                if (draw() || px > -1e3) requestAnimationFrame(loop); else run = false;
            };
            const kick = () => { if (!run && vis && !reduce) { run = true; requestAnimationFrame(loop); } };
            const at = (e) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
            if (!reduce) {
                host.addEventListener('pointermove', (e) => { [px, py] = at(e); kick(); });
                host.addEventListener('pointerleave', () => { px = py = -1e4; kick(); });
                host.addEventListener('pointerdown', (e) => {
                    const [cx, cy] = at(e);
                    for (const d of dots) { const dx = d.x - cx, dy = d.y - cy, dist = Math.hypot(dx, dy) || 1; if (dist < WAVE) { const f = (1 - dist / WAVE) * 14; d.vx += (dx / dist) * f; d.vy += (dy / dist) * f; } }
                    kick();
                });
            }
            const ro = new ResizeObserver(() => (box.isConnected ? build() : ro.disconnect()));
            ro.observe(box);
            const vo = new IntersectionObserver(([e]) => { vis = e.isIntersecting; kick(); });
            vo.observe(box);
            const mo = new MutationObserver(() => { if (!box.isConnected) { mo.disconnect(); vo.disconnect(); return; } colors(); draw(); });
            mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        });
    }

    // Grainient cards: cursor stirs the gradient focus (--gx/--gy are @property, so they transition).
    function initGrain() {
        if (reduce || !fine) return;
        document.querySelectorAll('.bx, .cap').forEach((el) => {
            el.addEventListener('pointermove', (e) => {
                const r = el.getBoundingClientRect();
                el.style.setProperty('--gx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
                el.style.setProperty('--gy', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
            });
            el.addEventListener('pointerleave', () => { el.style.removeProperty('--gx'); el.style.removeProperty('--gy'); });
        });
    }

    // hero layered parallax (pointer), max ~10px — subtle by design
    if (!reduce && fine) {
        addEventListener('pointermove', (e) => {
            const v = document.querySelector('[data-parallax]');
            if (!v) return;
            const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
            v.querySelectorAll('[data-depth]').forEach((l) => { const d = +l.dataset.depth / 2; l.style.transform = `translate3d(${-x * d}px, ${-y * d}px, 0)`; });
        }, { passive: true });
    }

    function onScroll() {
        document.getElementById('nav').classList.toggle('scrolled', scrollY > 8);
        const pr = document.querySelector('[data-process]');
        if (pr) {
            const r = pr.getBoundingClientRect();
            const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.1)));
            pr.style.setProperty('--p', p.toFixed(3));
            pr.querySelectorAll('.step').forEach((s, i) => s.classList.toggle('on', p >= i / 4 + 0.02));
        }
    }
    addEventListener('scroll', onScroll, { passive: true });

    /* ------------------------------------------------------------------ menus */
    function closeMenu() {
        document.body.classList.remove('menu-open');
        document.querySelector('.burger')?.setAttribute('aria-expanded', 'false');
        const dd = document.querySelector('.dd');
        if (dd) { dd.dataset.open = 'false'; dd.firstElementChild.setAttribute('aria-expanded', 'false'); }
    }
    document.addEventListener('click', (e) => {
        if (e.target.closest('.theme-btn')) {
            const dark = document.documentElement.dataset.theme !== 'dark';
            document.documentElement.dataset.theme = dark ? 'dark' : 'light';
            localStorage.setItem('theme', dark ? 'dark' : 'light');
            return;
        }
        const burger = e.target.closest('.burger');
        if (burger) {
            const open = !document.body.classList.contains('menu-open');
            document.body.classList.toggle('menu-open', open);
            burger.setAttribute('aria-expanded', open);
            burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
            return;
        }
        const ddBtn = e.target.closest('.dd > button');
        const dd = document.querySelector('.dd');
        if (ddBtn) { const o = dd.dataset.open !== 'true'; dd.dataset.open = o; ddBtn.setAttribute('aria-expanded', o); return; }
        if (dd && !e.target.closest('.dd')) { dd.dataset.open = 'false'; dd.firstElementChild.setAttribute('aria-expanded', 'false'); }
        // re-clicking the current anchor route should still scroll
        const a = e.target.closest('a[href^="#/"]');
        if (a && a.getAttribute('href') === location.hash) route();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('mouseover', (e) => {
        if (!fine) return;
        const dd = document.querySelector('.dd');
        if (!dd) return;
        if (e.target.closest('.dd')) { dd.dataset.open = 'true'; dd.firstElementChild.setAttribute('aria-expanded', 'true'); }
        else if (dd.dataset.open === 'true' && !dd.contains(document.activeElement)) { dd.dataset.open = 'false'; dd.firstElementChild.setAttribute('aria-expanded', 'false'); }
    });

    renderChrome();
    addEventListener('hashchange', route);
    route();
})();
