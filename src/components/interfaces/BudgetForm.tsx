'use client';

import type React from 'react';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import {
    Globe,
    Zap,
    ShoppingCart,
    Building,
    Users,
    Briefcase,
    AlertTriangle,
    Info,
    Calendar,
    Gavel,
    Shield,
    Folder,
    Pencil,
    CreditCard,
    Receipt,
    AlarmCheck,
    Rocket,
    Heart,
    Star,
    Check,
    Mail,
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { estimate, isTimeline, type Timeline } from '@/lib/budget';
import { sendLead } from '@/lib/send-lead';
import { LOCALE, lookup, type Lang } from '@/i18n';
import { PT_BUDGET } from './BudgetForm.pt';

type T = <V>(es: V, en: V) => V;
export const budgetT = (lang: Lang): T => (es, en) => (lang === 'en' ? en : lang === 'pt' ? lookup(PT_BUDGET, es, en) : es);

interface PageType {
    id: string;
    name: string;
    description: string;
    basePrice: number;
    estimatedDays: number;
    icon: React.ReactNode;
    features: Array<{
        name: string;
        description: string;
        details: string[];
    }>;
}

// built per locale: t(es, en) picks the visitor's language
export const getPageTypes = (t: T): PageType[] => [
    {
        id: 'landing',
        name: 'Landing Page',
        description:
            t('Página de aterrizaje optimizada para conversiones con diseño atractivo y llamadas a la acción claras.', 'Landing page optimized for conversions, with an attractive design and clear calls to action.'),
        basePrice: 250,
        estimatedDays: 7,
        icon: <Globe className="h-4 w-4" />,
        features: [
            {
                name: t('Diseño responsive', 'Responsive design'),
                description:
                    t('Adaptación perfecta a todos los dispositivos móviles, tablets y escritorio', 'Seamless adaptation to every phone, tablet and desktop'),
                details: [
                    t('Optimización para móviles', 'Mobile optimization'),
                    t('Pruebas en múltiples dispositivos', 'Testing on multiple devices'),
                    t('Carga rápida en todas las pantallas', 'Fast loading on every screen'),
                    t('Navegación táctil optimizada', 'Optimized touch navigation'),
                ],
            },
            {
                name: t('Optimización SEO básica', 'Basic SEO optimization'),
                description: t('Configuración inicial para aparecer en Google y otros buscadores', 'Initial setup to show up on Google and other search engines'),
                details: [
                    t('Meta tags optimizados', 'Optimized meta tags'),
                    t('Estructura HTML semántica', 'Semantic HTML structure'),
                    t('Velocidad de carga optimizada', 'Optimized load speed'),
                    t('URLs amigables', 'Friendly URLs'),
                ],
            },
            {
                name: t('Formulario de contacto', 'Contact form'),
                description: t('Sistema de contacto funcional con validación y envío de emails', 'Working contact system with validation and email delivery'),
                details: [
                    t('Validación de campos', 'Field validation'),
                    t('Envío automático de emails', 'Automatic email delivery'),
                    t('Protección anti-spam', 'Anti-spam protection'),
                    t('Confirmación de envío', 'Submission confirmation'),
                ],
            },
            {
                name: t('Integración con analytics', 'Analytics integration'),
                description: t('Seguimiento básico de visitantes y comportamiento del sitio', 'Basic tracking of visitors and site behavior'),
                details: [
                    t('Google Analytics configurado', 'Google Analytics set up'),
                    t('Seguimiento de conversiones', 'Conversion tracking'),
                    t('Reportes de tráfico', 'Traffic reports'),
                    t('Métricas de rendimiento', 'Performance metrics'),
                ],
            },
        ],
    },
    {
        id: 'corporate',
        name: t('Página Corporativa', 'Corporate Website'),
        description:
            t('Sitio web profesional para empresas con múltiples secciones, portafolio e información institucional.', 'Professional website for companies with multiple sections, portfolio and company information.'),
        basePrice: 400,
        estimatedDays: 14,
        icon: <Building className="h-4 w-4" />,
        features: [
            {
                name: t('Múltiples páginas', 'Multiple pages'),
                description:
                    t('Estructura completa con varias secciones organizadas profesionalmente', 'Complete structure with several professionally organized sections'),
                details: [
                    t('Página de inicio', 'Home page'),
                    t('Sobre nosotros', 'About us'),
                    t('Servicios/Productos', 'Services/Products'),
                    t('Contacto', 'Contact'),
                    t('Navegación intuitiva', 'Intuitive navigation'),
                ],
            },
            {
                name: t('Portafolio/Galería', 'Portfolio/Gallery'),
                description: t('Showcase visual de trabajos, productos o servicios de la empresa', 'Visual showcase of the company’s work, products or services'),
                details: [
                    t('Galería de imágenes optimizada', 'Optimized image gallery'),
                    t('Categorización de proyectos', 'Project categorization'),
                    t('Lightbox para visualización', 'Lightbox viewer'),
                    t('Descripción de cada trabajo', 'Description of each piece of work'),
                ],
            },
            {
                name: t('Blog integrado', 'Built-in blog'),
                description: t('Sistema de blog para publicar noticias, artículos y actualizaciones', 'Blog system to publish news, articles and updates'),
                details: [
                    t('Editor de contenido fácil', 'Easy content editor'),
                    t('Categorías y etiquetas', 'Categories and tags'),
                    t('Comentarios opcionales', 'Optional comments'),
                    t('RSS feed automático', 'Automatic RSS feed'),
                ],
            },
            {
                name: t('Panel de administración básico', 'Basic admin panel'),
                description: t('Interfaz simple para gestionar contenido sin conocimientos técnicos', 'Simple interface to manage content with no technical knowledge'),
                details: [
                    t('Editor visual de contenido', 'Visual content editor'),
                    t('Gestión de imágenes', 'Image management'),
                    t('Usuarios con permisos', 'Users with permissions'),
                    t('Respaldos automáticos', 'Automatic backups'),
                ],
            },
        ],
    },
    {
        id: 'ecommerce',
        name: 'E-commerce',
        description:
            t('Tienda online completa con carrito de compras, pasarela de pagos y gestión de inventario.', 'Complete online store with shopping cart, payment gateway and inventory management.'),
        basePrice: 1000,
        estimatedDays: 30,
        icon: <ShoppingCart className="h-4 w-4" />,
        features: [
            {
                name: t('Carrito de compras', 'Shopping cart'),
                description:
                    t('Sistema completo de compras con cálculo automático de totales e impuestos', 'Complete checkout system with automatic totals and tax calculation'),
                details: [
                    t('Agregar/quitar productos', 'Add/remove products'),
                    t('Cálculo de impuestos', 'Tax calculation'),
                    t('Códigos de descuento', 'Discount codes'),
                    t('Guardado de carrito', 'Saved carts'),
                ],
            },
            {
                name: t('Pasarela de pagos', 'Payment gateway'),
                description: t('Integración segura con procesadores de pago populares', 'Secure integration with popular payment processors'),
                details: [
                    t('Mercado Pago integrado', 'Mercado Pago integration'),
                    t('Stripe para tarjetas', 'Stripe for cards'),
                    t('PayPal disponible', 'PayPal available'),
                    t('Transacciones seguras SSL', 'Secure SSL transactions'),
                ],
            },
            {
                name: t('Gestión de inventario', 'Inventory management'),
                description: t('Control automático de stock y productos disponibles', 'Automatic control of stock and available products'),
                details: [
                    t('Control de stock en tiempo real', 'Real-time stock control'),
                    t('Alertas de inventario bajo', 'Low-stock alerts'),
                    t('Variantes de productos', 'Product variants'),
                    t('Importación masiva de productos', 'Bulk product import'),
                ],
            },
            {
                name: t('Panel de administración', 'Admin panel'),
                description: t('Dashboard completo para gestionar ventas, productos y clientes', 'Complete dashboard to manage sales, products and customers'),
                details: [
                    t('Gestión de pedidos', 'Order management'),
                    t('Reportes de ventas', 'Sales reports'),
                    t('Administración de productos', 'Product management'),
                    t('Base de datos de clientes', 'Customer database'),
                ],
            },
        ],
    },
    {
        id: 'portfolio',
        name: t('Portafolio Personal', 'Personal Portfolio'),
        description:
            t('Sitio web personal para mostrar trabajos, habilidades y experiencia profesional de forma elegante.', 'Personal website to elegantly showcase your work, skills and professional experience.'),
        basePrice: 400,
        estimatedDays: 5,
        icon: <Users className="h-4 w-4" />,
        features: [
            {
                name: t('Galería de trabajos', 'Work gallery'),
                description: t('Showcase profesional de proyectos y trabajos realizados', 'Professional showcase of completed projects and work'),
                details: [
                    t('Organización por categorías', 'Organized by category'),
                    t('Imágenes en alta calidad', 'High-quality images'),
                    t('Descripción detallada de proyectos', 'Detailed project descriptions'),
                    t('Enlaces a trabajos en vivo', 'Links to live work'),
                ],
            },
            {
                name: t('CV descargable', 'Downloadable résumé'),
                description: t('Currículum profesional disponible para descarga en PDF', 'Professional résumé available as a PDF download'),
                details: [
                    t('Diseño profesional', 'Professional design'),
                    t('Información actualizable', 'Updatable information'),
                    t('Descarga directa en PDF', 'Direct PDF download'),
                    t('Optimizado para impresión', 'Print-optimized'),
                ],
            },
            {
                name: t('Formulario de contacto', 'Contact form'),
                description: t('Sistema de contacto directo para oportunidades laborales', 'Direct contact system for job opportunities'),
                details: [
                    t('Formulario personalizado', 'Custom form'),
                    t('Notificaciones inmediatas', 'Instant notifications'),
                    t('Filtro anti-spam', 'Anti-spam filter'),
                    t('Respuesta automática', 'Auto-reply'),
                ],
            },
            {
                name: t('Blog personal', 'Personal blog'),
                description: t('Espacio para compartir experiencias, conocimientos y actualizaciones', 'A space to share experiences, knowledge and updates'),
                details: [
                    t('Editor de contenido simple', 'Simple content editor'),
                    t('Categorización de posts', 'Post categorization'),
                    t('Compartir en redes sociales', 'Social media sharing'),
                    t('Comentarios de lectores', 'Reader comments'),
                ],
            },
        ],
    },
    {
        id: 'webapp',
        name: t('Aplicación Web', 'Web Application'),
        description:
            t('Aplicación web interactiva con funcionalidades avanzadas y base de datos personalizada.', 'Interactive web application with advanced features and a custom database.'),
        basePrice: 2000,
        estimatedDays: 45,
        icon: <Zap className="h-4 w-4" />,
        features: [
            {
                name: t('Base de datos personalizada', 'Custom database'),
                description:
                    t('Sistema de almacenamiento diseñado específicamente para tu aplicación', 'Storage system designed specifically for your application'),
                details: [
                    t('Diseño de esquema personalizado', 'Custom schema design'),
                    t('Optimización de consultas', 'Query optimization'),
                    t('Respaldos automáticos', 'Automatic backups'),
                    t('Escalabilidad garantizada', 'Guaranteed scalability'),
                ],
            },
            {
                name: t('Autenticación de usuarios', 'User authentication'),
                description: t('Sistema seguro de registro, login y gestión de usuarios', 'Secure sign-up, login and user management'),
                details: [
                    t('Registro y login seguro', 'Secure sign-up and login'),
                    t('Recuperación de contraseñas', 'Password recovery'),
                    t('Verificación por email', 'Email verification'),
                    t('Roles y permisos', 'Roles and permissions'),
                ],
            },
            {
                name: t('Dashboard interactivo', 'Interactive dashboard'),
                description:
                    t('Panel de control con métricas, gráficos y funcionalidades principales', 'Control panel with metrics, charts and core features'),
                details: [
                    t('Gráficos en tiempo real', 'Real-time charts'),
                    t('Métricas personalizadas', 'Custom metrics'),
                    t('Interfaz intuitiva', 'Intuitive interface'),
                    t('Exportación de datos', 'Data export'),
                ],
            },
            {
                name: t('API personalizada', 'Custom API'),
                description:
                    t('Interfaz de programación para integraciones y funcionalidades avanzadas', 'Programming interface for integrations and advanced features'),
                details: [
                    t('Endpoints personalizados', 'Custom endpoints'),
                    t('Documentación completa', 'Full documentation'),
                    t('Autenticación API', 'API authentication'),
                    t('Límites de uso configurables', 'Configurable rate limits'),
                ],
            },
        ],
    },
    {
        id: 'saas',
        name: t('Plataforma SaaS', 'SaaS Platform'),
        description:
            t('Plataforma completa de Software como Servicio con suscripciones, múltiples usuarios y funcionalidades avanzadas.', 'Complete Software-as-a-Service platform with subscriptions, multiple users and advanced features.'),
        basePrice: 3500,
        estimatedDays: 60,
        icon: <Briefcase className="h-4 w-4" />,
        features: [
            {
                name: t('Sistema de suscripciones', 'Subscription system'),
                description:
                    t('Gestión completa de planes, pagos recurrentes y facturación automática', 'Full management of plans, recurring payments and automatic billing'),
                details: [
                    t('Múltiples planes de precios', 'Multiple pricing plans'),
                    t('Facturación automática', 'Automatic billing'),
                    t('Gestión de upgrades/downgrades', 'Upgrade/downgrade management'),
                    t('Reportes financieros', 'Financial reports'),
                ],
            },
            {
                name: 'Multi-tenant',
                description:
                    t('Arquitectura que permite múltiples clientes con datos completamente separados', 'Architecture that supports multiple clients with fully isolated data'),
                details: [
                    t('Aislamiento total de datos', 'Complete data isolation'),
                    t('Personalización por cliente', 'Per-client customization'),
                    t('Escalabilidad automática', 'Automatic scaling'),
                    t('Seguridad empresarial', 'Enterprise-grade security'),
                ],
            },
            {
                name: t('Dashboard avanzado', 'Advanced dashboard'),
                description:
                    t('Panel de control empresarial con analytics profundos y reportes detallados', 'Business control panel with in-depth analytics and detailed reports'),
                details: [
                    t('Analytics en tiempo real', 'Real-time analytics'),
                    t('Reportes personalizables', 'Customizable reports'),
                    t('KPIs empresariales', 'Business KPIs'),
                    t('Exportación avanzada', 'Advanced export'),
                ],
            },
            {
                name: t('Integraciones API', 'API integrations'),
                description: t('Conexiones con servicios externos y herramientas empresariales', 'Connections to external services and business tools'),
                details: [
                    t('APIs de terceros', 'Third-party APIs'),
                    t('Webhooks configurables', 'Configurable webhooks'),
                    t('Sincronización automática', 'Automatic sync'),
                    t('Monitoreo de integraciones', 'Integration monitoring'),
                ],
            },
            {
                name: t('Soporte 24/7', '24/7 support'),
                description: t('Soporte técnico especializado disponible las 24 horas del día', 'Specialized technical support available around the clock'),
                details: [
                    t('Chat en vivo', 'Live chat'),
                    t('Soporte por email', 'Email support'),
                    t('Base de conocimientos', 'Knowledge base'),
                    t('Tiempo de respuesta garantizado', 'Guaranteed response time'),
                ],
            },
        ],
    },
];

export const getAdditionalFeatures = (t: T) => [
    {
        id: 'seo',
        name: t('SEO Avanzado', 'Advanced SEO'),
        price: 100,
        description:
            t('Optimización completa para motores de búsqueda incluyendo meta tags, sitemap XML, robots.txt, optimización de velocidad, análisis de palabras clave y configuración de Google Analytics y Search Console.', 'Complete search engine optimization including meta tags, XML sitemap, robots.txt, speed optimization, keyword research and Google Analytics and Search Console setup.'),
        benefits: [
            t('Mejor posicionamiento en Google', 'Better Google rankings'),
            t('Aumento del tráfico orgánico', 'More organic traffic'),
            t('Análisis de competencia', 'Competitor analysis'),
            t('Reportes mensuales de rendimiento', 'Monthly performance reports'),
        ],
    },
    {
        id: 'multilang',
        name: t('Sitio Multiidioma', 'Multilingual Site'),
        price: 500,
        description:
            t('Implementación completa de múltiples idiomas con gestión de contenido traducido, URLs localizadas y detección automática del idioma del usuario.', 'Full multi-language implementation with translated content management, localized URLs and automatic detection of the user’s language.'),
        benefits: [
            t('Alcance internacional', 'International reach'),
            t('Mejor experiencia de usuario', 'Better user experience'),
            t('URLs optimizadas por idioma', 'Language-optimized URLs'),
            t('Gestión fácil de traducciones', 'Easy translation management'),
        ],
    },
    {
        id: 'cms',
        name: t('CMS Personalizado', 'Custom CMS'),
        price: 800,
        description:
            t('Sistema de gestión de contenido a medida que permite editar textos, imágenes y páginas sin conocimientos técnicos, con roles de usuario y flujo de aprobación.', 'Custom content management system to edit text, images and pages with no technical knowledge, with user roles and an approval workflow.'),
        benefits: [
            t('Control total del contenido', 'Full content control'),
            t('Interfaz intuitiva', 'Intuitive interface'),
            t('Múltiples usuarios', 'Multiple users'),
            t('Historial de cambios', 'Change history'),
            t('Respaldos automáticos', 'Automatic backups'),
        ],
    },
    {
        id: 'analytics',
        name: t('Analytics Avanzado', 'Advanced Analytics'),
        price: 100,
        description:
            t('Implementación de herramientas de análisis avanzadas incluyendo Google Analytics 4, heatmaps, seguimiento de conversiones y dashboard personalizado con métricas clave.', 'Implementation of advanced analytics tools including Google Analytics 4, heatmaps, conversion tracking and a custom dashboard with key metrics.'),
        benefits: [
            t('Métricas detalladas de usuarios', 'Detailed user metrics'),
            t('Análisis de comportamiento', 'Behavior analysis'),
            t('Seguimiento de objetivos', 'Goal tracking'),
            t('Reportes automatizados', 'Automated reports'),
        ],
    },
    {
        id: 'maintenance',
        name: t('Mantenimiento (6 meses)', 'Maintenance (6 months)'),
        price: 600,
        description:
            t('Servicio completo de mantenimiento que incluye actualizaciones de seguridad, respaldos semanales, monitoreo de rendimiento, corrección de errores menores y soporte técnico prioritario.', 'Complete maintenance service including security updates, weekly backups, performance monitoring, minor bug fixes and priority technical support.'),
        benefits: [
            t('Sitio siempre actualizado', 'Always up-to-date site'),
            t('Respaldos automáticos', 'Automatic backups'),
            t('Soporte prioritario', 'Priority support'),
            t('Monitoreo 24/7', '24/7 monitoring'),
            t('Corrección de errores incluida', 'Bug fixes included'),
        ],
    },
    {
        id: 'hosting',
        name: t('Hosting Premium (1 año)', 'Premium Hosting (1 year)'),
        price: 100,
        description:
            t('Hosting de alta calidad con SSD, CDN global, certificado SSL, copias de seguridad diarias, 99.9% uptime garantizado y soporte técnico especializado.', 'High-quality hosting with SSD, global CDN, SSL certificate, daily backups, 99.9% guaranteed uptime and specialized technical support.'),
        benefits: [
            t('Velocidad de carga superior', 'Superior load speed'),
            t('Seguridad garantizada', 'Guaranteed security'),
            t('Soporte 24/7', '24/7 support'),
            t('99.9% tiempo activo', '99.9% uptime'),
            t('CDN global incluido', 'Global CDN included'),
        ],
    },
];

export default function BudgetForm({ lang = 'es' }: { lang?: Lang }) {
    const t = budgetT(lang);
    const pageTypes = getPageTypes(t);
    const additionalFeatures = getAdditionalFeatures(t);
    const [selectedPageType, setSelectedPageType] = useState<string>('');
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
    const [timeline, setTimeline] = useState<Timeline>('normal');
    const [clientInfo, setClientInfo] = useState({
        name: '',
        email: '',
        company: '',
        description: '',
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

    const selectedPage = pageTypes.find((page) => page.id === selectedPageType);

    // (Radix Select's hidden native <select> emits '' when its value is set from code: onValueChange ignores it)
    // preselection from the /precios links and estimator: ?tipo=ecommerce&extras=seo&extras=cms&plazo=urgent
    useEffect(() => {
        const q = new URLSearchParams(location.search);
        const type = q.get('tipo');
        if (pageTypes.some((p) => p.id === type)) setSelectedPageType(type!);
        const extras = q.getAll('extras');
        setSelectedFeatures(additionalFeatures.map((f) => f.id).filter((id) => extras.includes(id)));
        const pace = q.get('plazo');
        if (isTimeline(pace)) setTimeline(pace);
    }, []);

    const quote = estimate(
        selectedPage?.basePrice ?? 0,
        additionalFeatures.filter((f) => selectedFeatures.includes(f.id)).map((f) => f.price),
        selectedPage?.estimatedDays ?? 0,
        timeline
    );
    const calculateEstimatedDays = () => quote.days;

    const getEstimatedDeliveryDate = () => {
        const days = calculateEstimatedDays();
        const today = new Date();
        const deliveryDate = new Date(today);
        deliveryDate.setDate(today.getDate() + days);

        return deliveryDate.toLocaleDateString(LOCALE[lang], {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const calculateTotal = () => quote.total;

    const handleFeatureToggle = (featureId: string) => {
        setSelectedFeatures((prev) =>
            prev.includes(featureId) ? prev.filter((id) => id !== featureId) : [...prev, featureId]
        );
    };

    // any change after sending is a new quote
    useEffect(() => setStatus('idle'), [selectedPageType, selectedFeatures, timeline, clientInfo]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!selectedPage) return;

        const honeypot = String(new FormData(e.currentTarget).get('website_confirm') ?? '');
        setStatus('sending');
        try {
            // the app prices it again from the ids and emails the PDF link; `total` only flags a price mismatch
            await sendLead({
                type: 'budget',
                lang,
                name: clientInfo.name.trim(),
                email: clientInfo.email.trim(),
                company: clientInfo.company.trim() || undefined,
                message: clientInfo.description.trim() || undefined,
                page: selectedPage.id,
                extras: selectedFeatures,
                timeline,
                total: calculateTotal(),
                website_confirm: honeypot,
            });
            setStatus('sent');
        } catch (error) {
            console.error('Error al enviar el presupuesto:', error);
            setStatus('failed');
        }
    };

    return (
        <div className="min-h-screen">
            <div className="mx-auto max-w-4xl px-4 pt-32 pb-16">
                {/* ── Header ── */}
                <section className="mb-16 border-b border-[var(--border)] pb-10">
                    <div className="mb-3 flex items-center gap-3">
                        <span className="inline-block h-px w-8 bg-[var(--primary)]" />
                        <span className="font-mono text-[0.65rem] font-bold tracking-[0.2em] text-[var(--primary)] uppercase">
                            {t('Presupuesto', 'Estimate')}
                        </span>
                    </div>
                    <h1
                        className="mb-4 text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] tracking-tight text-[var(--foreground)]"
                        style={{
                            fontFamily: 'var(--font-cocogoose), sans-serif',
                            fontWeight: 500,
                        }}>
                        {t('Calculadora de', 'Website')}
                        <br />
                        <em className="text-[var(--primary)] not-italic">{t('Presupuesto Web', 'Cost Calculator')}</em>
                    </h1>
                    <p className="max-w-xl text-[1.05rem] leading-relaxed text-[var(--muted-foreground)]">
                        {t('Configura tu proyecto paso a paso y obtén un presupuesto detallado al instante. Sin compromiso — transparencia total.', 'Set up your project step by step and get a detailed estimate instantly. No commitment — full transparency.')}
                    </p>
                </section>

                <form onSubmit={handleSubmit} className="space-y-14">
                    <input name="website_confirm" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                    {/* ── 01 · Tipo de Página ── */}
                    <section>
                        <div className="mb-6 flex items-baseline gap-4">
                            <span className="font-mono text-[0.7rem] font-bold text-[var(--primary)] opacity-60">
                                01
                            </span>
                            <div>
                                <h2
                                    className="text-xl font-semibold tracking-tight text-[var(--foreground)]"
                                    style={{
                                        fontFamily: 'var(--font-cocogoose), sans-serif',
                                        fontWeight: 500,
                                    }}>
                                    {t('Tipo de Página Web', 'Website Type')}
                                </h2>
                                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                                    {t('Selecciona el tipo de sitio que mejor se adapte a tus necesidades', 'Choose the type of site that best fits your needs')}
                                </p>
                            </div>
                        </div>

                        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-8">
                            <Select value={selectedPageType} onValueChange={(v) => v && setSelectedPageType(v)}>
                                <SelectTrigger className="border-[var(--border)] bg-[var(--background)] transition-colors hover:border-[var(--primary)] focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] data-[size=default]:h-14">
                                    <SelectValue placeholder={t('▸ Selecciona el tipo de página', '▸ Choose the website type')} />
                                </SelectTrigger>
                                <SelectContent className="border-[var(--border)] bg-[var(--card)]">
                                    {pageTypes.map((page) => (
                                        <SelectItem
                                            key={page.id}
                                            value={page.id}
                                            className="cursor-pointer py-3 transition-colors hover:bg-[var(--accent)]">
                                            <div className="flex items-center gap-3">
                                                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--background)]">
                                                    {page.icon}
                                                </span>
                                                <div>
                                                    <div className="font-medium text-[var(--foreground)]">
                                                        {page.name}
                                                    </div>
                                                    <div className="font-mono text-xs text-[var(--muted-foreground)]">
                                                        {t('Desde', 'From')} ${page.basePrice} USD
                                                    </div>
                                                </div>
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {selectedPage && (
                                <div className="mt-6 space-y-6">
                                    {/* Selected page detail */}
                                    <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-5 md:p-6">
                                        <div className="mb-4 flex items-start gap-4">
                                            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]">
                                                {selectedPage.icon}
                                            </span>
                                            <div className="flex-1">
                                                <h3
                                                    className="text-lg font-semibold text-[var(--foreground)]"
                                                    style={{
                                                        fontFamily:
                                                            'var(--font-cocogoose), sans-serif',
                                                        fontWeight: 500,
                                                    }}>
                                                    {selectedPage.name}
                                                </h3>
                                                <p className="mt-1 text-sm leading-relaxed text-[var(--muted-foreground)]">
                                                    {selectedPage.description}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Estimated time */}
                                        <div className="mb-5 flex items-center gap-3 rounded-lg border border-dashed border-[var(--border)] px-4 py-3">
                                            <Calendar className="h-4 w-4 flex-shrink-0 text-[var(--primary)]" />
                                            <div>
                                                <span className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">
                                                    {t('Tiempo estimado', 'Estimated time')}
                                                </span>
                                                <p className="font-mono text-sm font-bold text-[var(--foreground)]">
                                                    {selectedPage.estimatedDays} {t('días hábiles', 'business days')}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Features grid */}
                                        <TooltipProvider>
                                            <div className="mb-5 grid grid-cols-2 gap-2 md:grid-cols-3">
                                                {selectedPage.features.map((feature, index) => (
                                                    <div key={index} className="group">
                                                        <Tooltip>
                                                            <TooltipTrigger asChild>
                                                                <div className="flex w-full cursor-help items-center justify-between rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary)]/5">
                                                                    <span>{feature.name}</span>
                                                                    <Info className="h-3 w-3 flex-shrink-0 text-[var(--muted-foreground)] opacity-40 transition-opacity group-hover:opacity-100" />
                                                                </div>
                                                            </TooltipTrigger>
                                                            <TooltipContent className="max-w-xs border-[var(--border)] bg-[var(--card)] p-3">
                                                                <p className="text-sm text-[var(--foreground)]">
                                                                    {feature.description}
                                                                </p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="mt-0.5 h-5 w-full text-[0.65rem] text-[var(--muted-foreground)] hover:text-[var(--primary)]">
                                                                    {t('Ver detalles', 'View details')} →
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent className="max-w-md border-[var(--border)]">
                                                                <DialogHeader>
                                                                    <DialogTitle className="text-[var(--primary)]">
                                                                        {feature.name}
                                                                    </DialogTitle>
                                                                    <DialogDescription asChild>
                                                                        <div className="space-y-4 text-left">
                                                                            <p className="text-[var(--muted-foreground)]">
                                                                                {
                                                                                    feature.description
                                                                                }
                                                                            </p>
                                                                            <div>
                                                                                <h4 className="mb-3 text-xs font-bold tracking-wide text-[var(--foreground)] uppercase">
                                                                                    {t('Incluye:', 'Includes:')}
                                                                                </h4>
                                                                                <ul className="space-y-2">
                                                                                    {feature.details.map(
                                                                                        (
                                                                                            detail,
                                                                                            detailIndex
                                                                                        ) => (
                                                                                            <li
                                                                                                key={
                                                                                                    detailIndex
                                                                                                }
                                                                                                className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
                                                                                                <span className="inline-block h-1 w-1 flex-shrink-0 rounded-full bg-[var(--primary)]" />
                                                                                                {
                                                                                                    detail
                                                                                                }
                                                                                            </li>
                                                                                        )
                                                                                    )}
                                                                                </ul>
                                                                            </div>
                                                                        </div>
                                                                    </DialogDescription>
                                                                </DialogHeader>
                                                            </DialogContent>
                                                        </Dialog>
                                                    </div>
                                                ))}
                                            </div>
                                        </TooltipProvider>

                                        {/* Base price */}
                                        <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
                                            <span className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">
                                                {t('Precio base', 'Base price')}
                                            </span>
                                            <span className="font-mono text-2xl font-bold text-[var(--primary)]">
                                                ${selectedPage.basePrice}
                                                <span className="ml-1 text-xs font-semibold text-[var(--muted-foreground)]">
                                                    USD
                                                </span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* ── 02 · Características Adicionales ── */}
                    {selectedPageType && (
                        <section>
                            <div className="mb-6 flex items-baseline gap-4">
                                <span className="font-mono text-[0.7rem] font-bold text-[var(--primary)] opacity-60">
                                    02
                                </span>
                                <div>
                                    <h2
                                        className="text-xl font-semibold tracking-tight text-[var(--foreground)]"
                                        style={{
                                            fontFamily: 'var(--font-cocogoose), sans-serif',
                                            fontWeight: 500,
                                        }}>
                                        {t('Características Adicionales', 'Additional Features')}
                                    </h2>
                                    <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                                        {t('Potencia tu sitio web con funcionalidades que marquen la diferencia', 'Power up your website with features that make a difference')}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                                <TooltipProvider>
                                    {additionalFeatures.map((feature) => {
                                        const isSelected = selectedFeatures.includes(feature.id);
                                        return (
                                            <div
                                                key={feature.id}
                                                className={`relative rounded-xl border bg-[var(--card)] p-5 transition-all duration-200 ${
                                                    isSelected
                                                        ? 'border-[var(--primary)] shadow-sm'
                                                        : 'border-[var(--border)] hover:border-[var(--primary)]/40'
                                                }`}
                                                style={
                                                    isSelected
                                                        ? {
                                                              boxShadow:
                                                                  '3px 0 0 0 var(--primary) inset',
                                                          }
                                                        : {}
                                                }>
                                                {isSelected && (
                                                    <span className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)]">
                                                        <Check className="h-3 w-3" />
                                                    </span>
                                                )}

                                                <div className="flex items-start gap-3">
                                                    <Checkbox
                                                        id={feature.id}
                                                        checked={isSelected}
                                                        onCheckedChange={() =>
                                                            handleFeatureToggle(feature.id)
                                                        }
                                                        className="mt-0.5 h-4 w-4 border-[var(--border)] data-[state=checked]:border-[var(--primary)] data-[state=checked]:bg-[var(--primary)]"
                                                    />
                                                    <div className="flex-1 space-y-2">
                                                        <div className="flex items-center justify-between gap-2">
                                                            <Label
                                                                htmlFor={feature.id}
                                                                className="cursor-pointer text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--primary)]">
                                                                {feature.name}
                                                            </Label>
                                                            <span className="font-mono text-sm font-bold whitespace-nowrap text-[var(--primary)]">
                                                                +${feature.price}
                                                            </span>
                                                        </div>

                                                        <p className="line-clamp-2 text-xs leading-relaxed text-[var(--muted-foreground)]">
                                                            {feature.description}
                                                        </p>

                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="h-6 px-0 text-[0.7rem] font-semibold text-[var(--muted-foreground)] hover:text-[var(--primary)]">
                                                                    {t('Ver beneficios', 'View benefits')} →
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent className="max-w-lg border-[var(--border)]">
                                                                <DialogHeader>
                                                                    <DialogTitle className="flex items-center gap-3 text-[var(--foreground)]">
                                                                        {feature.name}
                                                                        <span className="font-mono text-sm font-bold text-[var(--primary)]">
                                                                            +${feature.price} USD
                                                                        </span>
                                                                    </DialogTitle>
                                                                    <DialogDescription asChild>
                                                                        <div className="space-y-4 text-left">
                                                                            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                                                                                {
                                                                                    feature.description
                                                                                }
                                                                            </p>
                                                                            <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-4">
                                                                                <h4 className="mb-3 text-xs font-bold tracking-wide text-[var(--foreground)] uppercase">
                                                                                    {t('Beneficios incluidos', 'Included benefits')}
                                                                                </h4>
                                                                                <ul className="space-y-2">
                                                                                    {feature.benefits.map(
                                                                                        (
                                                                                            benefit,
                                                                                            index
                                                                                        ) => (
                                                                                            <li
                                                                                                key={
                                                                                                    index
                                                                                                }
                                                                                                className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
                                                                                                <span className="inline-block h-1 w-1 flex-shrink-0 rounded-full bg-[var(--primary)]" />
                                                                                                {
                                                                                                    benefit
                                                                                                }
                                                                                            </li>
                                                                                        )
                                                                                    )}
                                                                                </ul>
                                                                            </div>
                                                                        </div>
                                                                    </DialogDescription>
                                                                </DialogHeader>
                                                            </DialogContent>
                                                        </Dialog>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </TooltipProvider>
                            </div>
                        </section>
                    )}

                    {/* ── 03 · Tiempo de Entrega ── */}
                    {selectedPageType && (
                        <section>
                            <div className="mb-6 flex items-baseline gap-4">
                                <span className="font-mono text-[0.7rem] font-bold text-[var(--primary)] opacity-60">
                                    03
                                </span>
                                <div>
                                    <h2
                                        className="text-xl font-semibold tracking-tight text-[var(--foreground)]"
                                        style={{
                                            fontFamily: 'var(--font-cocogoose), sans-serif',
                                            fontWeight: 500,
                                        }}>
                                        {t('Tiempo de Entrega', 'Delivery Time')}
                                    </h2>
                                    <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                                        {t('Elige la velocidad de desarrollo que mejor se adapte a tu agenda', 'Choose the development pace that best fits your schedule')}
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-8">
                                <Select value={timeline} onValueChange={(v) => isTimeline(v) && setTimeline(v)}>
                                    <SelectTrigger className="border-[var(--border)] bg-[var(--background)] transition-colors hover:border-[var(--primary)] focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] data-[size=default]:h-14">
                                        <SelectValue placeholder={t('▸ Selecciona un plazo de entrega', '▸ Choose a delivery timeline')} />
                                    </SelectTrigger>
                                    <SelectContent className="border-[var(--border)] bg-[var(--card)]">
                                        <SelectItem value="urgent" className="cursor-pointer py-3">
                                            <div className="flex items-center gap-3">
                                                <Rocket className="h-4 w-4 text-[var(--destructive)]" />
                                                <div>
                                                    <div className="font-medium text-[var(--foreground)]">
                                                        {t('Urgente', 'Urgent')}
                                                    </div>
                                                    <div className="font-mono text-xs text-[var(--muted-foreground)]">
                                                        {Math.max(
                                                            Math.ceil(
                                                                (selectedPage?.estimatedDays || 0) *
                                                                    0.7
                                                            ),
                                                            1
                                                        )}{' '}
                                                        {t('días · +30% precio', 'days · +30% price')}
                                                    </div>
                                                </div>
                                            </div>
                                        </SelectItem>
                                        <SelectItem value="normal" className="cursor-pointer py-3">
                                            <div className="flex items-center gap-3">
                                                <Star className="h-4 w-4 text-[var(--primary)]" />
                                                <div>
                                                    <div className="font-medium text-[var(--foreground)]">
                                                        Normal
                                                    </div>
                                                    <div className="font-mono text-xs text-[var(--muted-foreground)]">
                                                        {selectedPage?.estimatedDays || 0} {t('días · Precio estándar', 'days · Standard price')}
                                                    </div>
                                                </div>
                                            </div>
                                        </SelectItem>
                                        <SelectItem
                                            value="extended"
                                            className="cursor-pointer py-3">
                                            <div className="flex items-center gap-3">
                                                <Heart className="h-4 w-4 text-[var(--primary)]" />
                                                <div>
                                                    <div className="font-medium text-[var(--foreground)]">
                                                        Flexible
                                                    </div>
                                                    <div className="font-mono text-xs text-[var(--muted-foreground)]">
                                                        {Math.ceil(
                                                            (selectedPage?.estimatedDays || 0) * 1.2
                                                        )}{' '}
                                                        {t('días · 10% descuento', 'days · 10% discount')}
                                                    </div>
                                                </div>
                                            </div>
                                        </SelectItem>
                                    </SelectContent>
                                </Select>

                                {timeline && (
                                    <div className="mt-5 flex items-center gap-4 rounded-lg border border-dashed border-[var(--border)] px-4 py-3">
                                        <Calendar className="h-4 w-4 flex-shrink-0 text-[var(--primary)]" />
                                        <div className="flex-1">
                                            <span className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">
                                                {t('Fecha estimada de entrega', 'Estimated delivery date')}
                                            </span>
                                            <p className="text-sm font-bold text-[var(--foreground)]">
                                                {getEstimatedDeliveryDate()}
                                                <span className="ml-2 font-mono text-xs font-normal text-[var(--muted-foreground)]">
                                                    ({calculateEstimatedDays()} {t('días hábiles', 'business days')})
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </section>
                    )}

                    {/* ── 04 · Información del Cliente ── */}
                    {selectedPageType && (
                    <section>
                        <div className="mb-6 flex items-baseline gap-4">
                            <span className="font-mono text-[0.7rem] font-bold text-[var(--primary)] opacity-60">
                                04
                            </span>
                            <div>
                                <h2
                                    className="text-xl font-semibold tracking-tight text-[var(--foreground)]"
                                    style={{
                                        fontFamily: 'var(--font-cocogoose), sans-serif',
                                        fontWeight: 500,
                                    }}>
                                    {t('Información del Cliente', 'Client Information')}
                                </h2>
                                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                                    {t('Cuéntanos sobre ti y tu proyecto para personalizar tu cotización', 'Tell us about yourself and your project to tailor your quote')}
                                </p>
                            </div>
                        </div>

                        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-8">
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="name"
                                        className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">
                                        {t('Nombre completo', 'Full name')}{' '}
                                        <span className="text-[var(--primary)]">*</span>
                                    </Label>
                                    <Input
                                        id="name"
                                        autoComplete="name"
                                        minLength={2}
                                        maxLength={100}
                                        value={clientInfo.name}
                                        onChange={(e) =>
                                            setClientInfo((prev) => ({
                                                ...prev,
                                                name: e.target.value,
                                            }))
                                        }
                                        placeholder={t('Tu nombre completo', 'Your full name')}
                                        required
                                        className="h-11 border-[var(--border)] bg-[var(--background)] transition-colors focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="email"
                                        className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">
                                        {t('Email de contacto', 'Contact email')}{' '}
                                        <span className="text-[var(--primary)]">*</span>
                                    </Label>
                                    <Input
                                        id="email"
                                        autoComplete="email"
                                        maxLength={254}
                                        type="email"
                                        value={clientInfo.email}
                                        onChange={(e) =>
                                            setClientInfo((prev) => ({
                                                ...prev,
                                                email: e.target.value,
                                            }))
                                        }
                                        placeholder={t('tu@email.com', 'you@email.com')}
                                        required
                                        className="h-11 border-[var(--border)] bg-[var(--background)] transition-colors focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="company"
                                        className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">
                                        {t('Empresa', 'Company')}{' '}
                                        <span className="text-[var(--muted-foreground)] opacity-50">
                                            {t('(opcional)', '(optional)')}
                                        </span>
                                    </Label>
                                    <Input
                                        id="company"
                                        autoComplete="organization"
                                        maxLength={150}
                                        value={clientInfo.company}
                                        onChange={(e) =>
                                            setClientInfo((prev) => ({
                                                ...prev,
                                                company: e.target.value,
                                            }))
                                        }
                                        placeholder={t('Nombre de tu empresa', 'Your company name')}
                                        className="h-11 border-[var(--border)] bg-[var(--background)] transition-colors focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label
                                        htmlFor="description"
                                        className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">
                                        {t('Descripción del proyecto', 'Project description')}
                                    </Label>
                                    <Textarea
                                        id="description"
                                        maxLength={5000}
                                        value={clientInfo.description}
                                        onChange={(e) =>
                                            setClientInfo((prev) => ({
                                                ...prev,
                                                description: e.target.value,
                                            }))
                                        }
                                        placeholder={t('Cuéntanos sobre tu proyecto, objetivos, audiencia objetivo, funcionalidades específicas...', 'Tell us about your project, goals, target audience, specific features...')}
                                        rows={4}
                                        className="resize-none border-[var(--border)] bg-[var(--background)] transition-colors focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>
                    )}

                    {/* ── 05 · Resumen del Presupuesto ── */}
                    {selectedPageType && (
                        <section>
                            <div className="mb-6 flex items-baseline gap-4">
                                <span className="font-mono text-[0.7rem] font-bold text-[var(--primary)] opacity-60">
                                    05
                                </span>
                                <div>
                                    <h2
                                        className="text-xl font-semibold tracking-tight text-[var(--foreground)]"
                                        style={{
                                            fontFamily: 'var(--font-cocogoose), sans-serif',
                                            fontWeight: 500,
                                        }}>
                                        {t('Resumen del Presupuesto', 'Estimate Summary')}
                                    </h2>
                                    <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                                        {t('Desglose completo de tu inversión', 'Full breakdown of your investment')}
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)]">
                                {/* Line items */}
                                <div className="space-y-0 divide-y divide-[var(--border)] p-6 md:p-8">
                                    {/* Base price */}
                                    <div className="flex items-center justify-between pb-3">
                                        <span className="text-sm font-medium text-[var(--foreground)]">
                                            {selectedPage?.name}
                                        </span>
                                        <span className="font-mono text-sm font-bold text-[var(--foreground)]">
                                            ${selectedPage?.basePrice} USD
                                        </span>
                                    </div>

                                    {/* Additional features */}
                                    {selectedFeatures.map((featureId) => {
                                        const feature = additionalFeatures.find(
                                            (f) => f.id === featureId
                                        );
                                        return feature ? (
                                            <div
                                                key={featureId}
                                                className="flex items-center justify-between py-3">
                                                <span className="text-sm text-[var(--muted-foreground)]">
                                                    {feature.name}
                                                </span>
                                                <span className="font-mono text-sm text-[var(--muted-foreground)]">
                                                    +${feature.price} USD
                                                </span>
                                            </div>
                                        ) : null;
                                    })}

                                    {/* Urgency surcharge */}
                                    {timeline === 'urgent' && (
                                        <div className="flex items-center justify-between py-3">
                                            <span className="flex items-center gap-2 text-sm text-[var(--destructive)]">
                                                <Rocket className="h-3 w-3" /> {t('Recargo urgencia', 'Rush surcharge')}
                                                (30%)
                                            </span>
                                            <span className="font-mono text-sm text-[var(--destructive)]">
                                                +$
                                                {Math.round(
                                                    ((selectedPage?.basePrice || 0) +
                                                        selectedFeatures.reduce((total, fId) => {
                                                            const f = additionalFeatures.find(
                                                                (feat) => feat.id === fId
                                                            );
                                                            return total + (f?.price || 0);
                                                        }, 0)) *
                                                        0.3
                                                )}{' '}
                                                USD
                                            </span>
                                        </div>
                                    )}

                                    {/* Flexibility discount */}
                                    {timeline === 'extended' && (
                                        <div className="flex items-center justify-between py-3">
                                            <span className="flex items-center gap-2 text-sm text-[var(--primary)]">
                                                <Heart className="h-3 w-3" /> {t('Descuento flexibilidad', 'Flexibility discount')}
                                                (10%)
                                            </span>
                                            <span className="font-mono text-sm text-[var(--primary)]">
                                                -$
                                                {Math.round(
                                                    ((selectedPage?.basePrice || 0) +
                                                        selectedFeatures.reduce((total, fId) => {
                                                            const f = additionalFeatures.find(
                                                                (feat) => feat.id === fId
                                                            );
                                                            return total + (f?.price || 0);
                                                        }, 0)) *
                                                        0.1
                                                )}{' '}
                                                USD
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Total */}
                                <div className="border-t-2 border-[var(--primary)] bg-[var(--background)] px-6 py-5 md:px-8">
                                    <div className="flex flex-col items-center justify-between gap-2 md:flex-row">
                                        <span className="text-xs font-bold tracking-[0.15em] text-[var(--muted-foreground)] uppercase">
                                            {t('Total de inversión', 'Total investment')}
                                        </span>
                                        <div className="text-right">
                                            <span
                                                className="font-mono text-3xl font-bold text-[var(--primary)] md:text-4xl"
                                                style={{ letterSpacing: '-0.04em' }}>
                                                ${calculateTotal()}
                                            </span>
                                            <span className="ml-1 text-sm font-semibold text-[var(--muted-foreground)]">
                                                USD
                                            </span>
                                        </div>
                                    </div>
                                    {timeline && (
                                        <div className="mt-3 flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
                                            <Calendar className="h-3 w-3 flex-shrink-0" />
                                            {t('Entrega estimada:', 'Estimated delivery:')}{' '}
                                            <strong className="text-[var(--foreground)]">
                                                {getEstimatedDeliveryDate()}
                                            </strong>
                                        </div>
                                    )}
                                </div>

                                {/* Submit button */}
                                <div className="border-t border-[var(--border)] p-6 md:p-8">
                                    <Button
                                        type="submit"
                                        disabled={status === 'sending' || status === 'sent'}
                                        className="h-14 w-full bg-[var(--primary)] text-base font-bold text-[var(--primary-foreground)] transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                                        style={{
                                            fontFamily: 'var(--font-cocogoose), sans-serif',
                                            fontWeight: 500,
                                            letterSpacing: '-0.01em',
                                        }}>
                                        {status === 'sending' ? (
                                            <span className="flex items-center gap-3">
                                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                                {t('Enviando...', 'Sending...')}
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                {t('Recibir por correo', 'Get it by email')}
                                                <Mail className="h-4 w-4" />
                                            </span>
                                        )}
                                    </Button>

                                    <div role="status">
                                        {status === 'sent' && (
                                            <div className="mt-4 flex items-start gap-3 rounded-lg border border-[var(--primary)]/30 bg-[var(--primary)]/5 p-4">
                                                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--primary)]" />
                                                <div>
                                                    <p className="text-sm font-semibold text-[var(--foreground)]">
                                                        {t('Te enviamos el presupuesto por correo', 'We’ve emailed you the quote')}
                                                    </p>
                                                    <p className="text-sm wrap-anywhere text-[var(--muted-foreground)]">
                                                        {t('Abre el PDF con el botón del mensaje que enviamos a', 'Open the PDF with the button in the message we sent to')}{' '}
                                                        <strong>{clientInfo.email.trim()}</strong>.{' '}
                                                        {t('Si no llega en unos minutos, revisa la carpeta de spam.', 'If it doesn’t arrive in a few minutes, check your spam folder.')}
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {status === 'failed' && (
                                        <div role="alert" className="mt-4 flex items-start gap-3 rounded-lg border border-[var(--destructive)]/30 bg-[var(--destructive)]/5 p-4">
                                            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--destructive)]" />
                                            <div>
                                                <p className="text-sm font-semibold text-[var(--foreground)]">
                                                    {t('No pudimos enviar tu presupuesto', 'We couldn’t send your quote')}
                                                </p>
                                                <p className="text-xs text-[var(--muted-foreground)]">
                                                    {t('Revisa tu correo electrónico y prueba de nuevo, o escríbenos a contacto@devanthos.com.', 'Check your email address and try again, or write to us at contacto@devanthos.com.')}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Terms */}
                                <div className="border-t border-[var(--border)] px-6 py-6 md:px-8">
                                    <h4 className="mb-4 flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-[var(--foreground)] uppercase">
                                        <Gavel className="h-3 w-3 text-[var(--muted-foreground)]" />
                                        {t('Términos y Condiciones', 'Terms and Conditions')}
                                    </h4>
                                    <div className="grid grid-cols-1 gap-3 text-[0.8rem] leading-relaxed text-[var(--muted-foreground)] md:grid-cols-2">
                                        <div className="space-y-2.5">
                                            <p className="flex items-start gap-2">
                                                <AlarmCheck className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--primary)] opacity-60" />
                                                <span>
                                                    <strong className="text-[var(--foreground)]">
                                                        {t('Validez:', 'Validity:')}
                                                    </strong>{' '}
                                                    {t('10 días calendario desde la emisión.', '10 calendar days from issue.')}
                                                </span>
                                            </p>
                                            <p className="flex items-start gap-2">
                                                <Receipt className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--primary)] opacity-60" />
                                                <span>
                                                    <strong className="text-[var(--foreground)]">
                                                        {t('Exclusividad:', 'Exclusivity:')}
                                                    </strong>{' '}
                                                    {t('Precios válidos para el proyecto especificado.', 'Prices valid for the specified project only.')}
                                                </span>
                                            </p>
                                            <p className="flex items-start gap-2">
                                                <CreditCard className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--primary)] opacity-60" />
                                                <span>
                                                    <strong className="text-[var(--foreground)]">
                                                        {t('Pago:', 'Payment:')}
                                                    </strong>{' '}
                                                    {t('50% al inicio · 25% con el prototipo · 25% al finalizar.', '50% at kickoff · 25% on prototype delivery · 25% on completion.')}
                                                </span>
                                            </p>
                                            <p className="flex items-start gap-2">
                                                <Pencil className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--primary)] opacity-60" />
                                                <span>
                                                    <strong className="text-[var(--foreground)]">
                                                        {t('Revisiones:', 'Revisions:')}
                                                    </strong>{' '}
                                                    {t('5 incluidas. Extra: $5 USD c/u.', '5 included. Extra: $5 USD each.')}
                                                </span>
                                            </p>
                                        </div>
                                        <div className="space-y-2.5">
                                            <p className="flex items-start gap-2">
                                                <Folder className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--primary)] opacity-60" />
                                                <span>
                                                    <strong className="text-[var(--foreground)]">
                                                        {t('Contenido:', 'Content:')}
                                                    </strong>{' '}
                                                    {t('El cliente provee textos, imágenes y logos.', 'The client provides copy, images and logos.')}
                                                </span>
                                            </p>
                                            <p className="flex items-start gap-2">
                                                <Globe className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--primary)] opacity-60" />
                                                <span>
                                                    <strong className="text-[var(--foreground)]">
                                                        {t('Hosting y dominio:', 'Hosting and domain:')}
                                                    </strong>{' '}
                                                    {t('No incluidos. Se cotizan aparte.', 'Not included. Quoted separately.')}
                                                </span>
                                            </p>
                                            <p className="flex items-start gap-2">
                                                <Shield className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--primary)] opacity-60" />
                                                <span>
                                                    <strong className="text-[var(--foreground)]">
                                                        {t('Garantía:', 'Warranty:')}
                                                    </strong>{' '}
                                                    {t('3 meses de mantenimiento básico (corrección de bugs).', '3 months of basic maintenance (bug fixes).')}
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                    <p className="mt-4 border-t border-[var(--border)] pt-3 text-center text-[0.7rem] text-[var(--muted-foreground)] opacity-70">
                                        {t('Al solicitar la cotización, acepta estos términos. Para dudas, contáctenos directamente.', 'By requesting the quote, you accept these terms. For questions, contact us directly.')}
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}
                </form>
            </div>
        </div>
    );
}
