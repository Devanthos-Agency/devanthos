// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

import sitemap from '@astrojs/sitemap';

import { isNoindex } from './src/i18n.ts';

// https://astro.build/config
export default defineConfig({
    vite: {
        plugins: [tailwindcss()],
        optimizeDeps: {
            include: ['motion/react', 'ogl', 'lenis', 'gsap', 'gsap/ScrollTrigger'],
        },
    },
    site: 'https://www.devanthos.com',
    // URLs without trailing slash everywhere (internal links, canonical, hreflang, sitemap); vercel.json redirects /x/ → /x
    trailingSlash: 'never',

    // es = default (no prefix), en under /en/ with translated slugs (see src/i18n.ts)
    i18n: {
        defaultLocale: 'es',
        locales: ['es', 'en', 'pt'],
        routing: { prefixDefaultLocale: false },
    },

    integrations: [
        react(),
        mdx(),
        // ponytail: no lastmod (build time ≠ real change date); add real dates per page if Search Console needs them
        sitemap({ filter: (page) => !isNoindex(new URL(page).pathname) }),
    ],
});
