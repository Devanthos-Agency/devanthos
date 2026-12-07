// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    vite: {
        plugins: [tailwindcss()],
        optimizeDeps: {
            include: ['motion/react', 'ogl', 'lenis', 'gsap', 'gsap/ScrollTrigger'],
        },
    },
    site: 'https://www.devanthos.com',

    // es = default (no prefix), en under /en/ with translated slugs (see src/i18n.ts)
    i18n: {
        defaultLocale: 'es',
        locales: ['es', 'en', 'pt'],
        routing: { prefixDefaultLocale: false },
    },

    integrations: [
        react(),
        mdx(),
        sitemap({
            serialize(item) {
                item.lastmod = `${new Date()}`;
                return item;
            },
        }),
    ],
});
