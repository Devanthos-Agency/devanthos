// Blog posts per locale: Spanish posts live in src/content/blog/*.mdx, translations in src/content/blog/<lang>/*.mdx
// with `translationOf: <spanish-slug>` in their frontmatter to link them (language switcher + hreflang).
import { getCollection, type CollectionEntry } from 'astro:content';
import { asLang, localize, LANGS, type Lang } from '@/i18n';

type Post = CollectionEntry<'blog'>;

export const postLang = (p: Post): Lang => (p.id.includes('/') ? asLang(p.id.split('/')[0]) : 'es');
export const postSlug = (p: Post) => p.id.replace(/^[a-z]{2}\//, '');

export async function getPosts(lang: Lang) {
    const posts = await getCollection('blog', (p) => postLang(p) === lang);
    return posts.sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
}

/** URL of a post in every locale it exists in. */
export async function postAlternates(p: Post): Promise<Partial<Record<Lang, string>>> {
    const all = await getCollection('blog');
    const esSlug = postLang(p) === 'es' ? p.id : p.data.translationOf;
    const alts: Partial<Record<Lang, string>> = {};
    for (const lang of LANGS) {
        const match = lang === 'es' ? all.find((x) => x.id === esSlug) : all.find((x) => postLang(x) === lang && x.data.translationOf === esSlug);
        if (match) alts[lang] = localize(`/blog/${postSlug(match)}`, lang);
    }
    return alts;
}
