// i18n: Spanish is the default locale (no URL prefix); English lives under /en and Portuguese (pt-BR) under /pt,
// both with translated slugs. Every page/component reads the locale from Astro.currentLocale:
//   const { lang, t, l } = i18n(Astro.currentLocale);
//   t('Hola', 'Hello')     → string for the current locale. Portuguese is looked up in src/i18n-pt.ts,
//                            keyed by the Spanish text (deep: arrays/objects of strings work too).
//   l('/precios')          → '/precios' | '/en/pricing' | '/pt/precos'
import { PT } from './i18n-pt';

export const LANGS = ['es', 'en', 'pt'] as const;
export type Lang = (typeof LANGS)[number];
type Prefixed = Exclude<Lang, 'es'>;

export const LOCALE: Record<Lang, string> = { es: 'es-AR', en: 'en-US', pt: 'pt-BR' };
export const OG_LOCALE: Record<Lang, string> = { es: 'es_ES', en: 'en_US', pt: 'pt_BR' };
export const LANG_NAME: Record<Lang, string> = { es: 'Español', en: 'English', pt: 'Português' };

/** Spanish URL segment → [English, Portuguese] segment. Unlisted segments (project/author slugs) are shared. */
const SEG: Record<string, [en: string, pt: string]> = {
    desarrollo: ['development', 'desenvolvimento'],
    ia: ['ai', 'ia'],
    proyectos: ['projects', 'projetos'],
    nosotros: ['about', 'sobre'],
    contacto: ['contact', 'contato'],
    sistema: ['design-system', 'design-system'],
    soluciones: ['solutions', 'solucoes'],
    educacion: ['education', 'educacao'],
    finanzas: ['finance', 'financas'],
    salud: ['health', 'saude'],
    tecnologia: ['technology', 'tecnologia'],
    productos: ['products', 'produtos'],
    mantenimiento: ['maintenance', 'manutencao'],
    empresa: ['company', 'empresa'],
    socios: ['partners', 'parceiros'],
    precios: ['pricing', 'precos'],
    'presupuesto-web': ['website-quote', 'orcamento-site'],
    recursos: ['resources', 'recursos'],
    tutoriales: ['tutorials', 'tutoriais'],
    comunidad: ['community', 'comunidade'],
    autor: ['author', 'autor'],
};
const IDX: Record<Prefixed, 0 | 1> = { en: 0, pt: 1 };
const REV = Object.fromEntries(
    (['en', 'pt'] as const).map((lang) => [lang, Object.fromEntries(Object.entries(SEG).map(([es, s]) => [s[IDX[lang]], es]))])
) as Record<Prefixed, Record<string, string>>;
const PREFIX = /^\/(en|pt)([/?#]|$)/;

export const asLang = (l?: string): Lang => (l === 'en' || l === 'pt' ? l : 'es');

/** Localize an internal Spanish path (may carry ?query / #hash). External and already-localized URLs pass through. */
export function localize(path: string, lang: Lang) {
    if (lang === 'es' || !path.startsWith('/') || PREFIX.test(path)) return path;
    const [, p, rest] = path.match(/^([^?#]*)(.*)$/)!;
    const segs = p.split('/').filter(Boolean).map((s) => SEG[s]?.[IDX[lang]] ?? s);
    return `/${lang}${segs.length ? '/' + segs.join('/') : ''}${rest}`;
}

/** Spanish path for any localized path (inverse of localize). */
export function toEs(path: string) {
    const [first, ...segs] = path.split('/').filter(Boolean);
    if (first !== 'en' && first !== 'pt') return path;
    return '/' + segs.map((s) => REV[first][s] ?? s).join('/');
}

/** Spanish paths kept out of the index (noindex + not in sitemap) until they have real content. */
export const NOINDEX = ['/comunidad', '/recursos/tutoriales', '/sistema'];
export const isNoindex = (pathname: string) => NOINDEX.includes(toEs(pathname.replace(/\/$/, '') || '/'));

/** URL of the current page in every locale (blog posts override with their own translations). */
export const alternates = (pathname: string): Record<Lang, string> => {
    const es = toEs(pathname.replace(/\/$/, '') || '/');
    return { es, en: localize(es, 'en'), pt: localize(es, 'pt') };
};

const warned = new Set<string>();
/** Value in `dict` for a Spanish value: strings looked up, arrays/objects mapped deeply. Misses fall back to English and warn. */
export function lookup<V>(dict: Record<string, string>, es: V, en: V): V {
    if (typeof es === 'string') {
        if (es in dict) return dict[es] as V;
        // ponytail: missing keys fall back to English and warn; grep the build/console log for "[i18n:pt]".
        if (es !== en && !warned.has(es)) warned.add(es), console.warn('[i18n:pt] missing:', JSON.stringify(es));
        return en;
    }
    if (Array.isArray(es)) return es.map((x, i) => lookup(dict, x, (en as unknown[])[i])) as V;
    if (es && typeof es === 'object') return Object.fromEntries(Object.entries(es).map(([k, x]) => [k, lookup(dict, x, (en as any)[k])])) as V;
    return es;
}

export function i18n(locale?: string) {
    const lang = asLang(locale);
    return {
        lang,
        t: <V>(es: V, en: V): V => (lang === 'es' ? es : lang === 'en' ? en : lookup(PT, es, en)),
        l: (path: string) => localize(path, lang),
    };
}
