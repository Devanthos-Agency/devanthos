import { ThemeProvider } from 'next-themes';
import { ThemeToggle as BeuiThemeToggle } from '@/components/motion/theme-toggle';
import type { Lang } from '@/i18n';

const LABELS = {
    es: { switchToDark: 'Cambiar a modo oscuro', switchToLight: 'Cambiar a modo claro' },
    en: { switchToDark: 'Switch to dark mode', switchToLight: 'Switch to light mode' },
    pt: { switchToDark: 'Mudar para o modo escuro', switchToLight: 'Mudar para o modo claro' },
};

// beui.dev theme toggle. next-themes writes `data-theme` on <html> (the attribute site.css keys dark mode on)
// and persists to localStorage 'theme' — same key the pre-paint script in SiteLayout reads.
export default function ThemeToggle({ lang = 'es' }: { lang?: Lang }) {
    return (
        <ThemeProvider attribute="data-theme" enableSystem>
            <BeuiThemeToggle
                variant="circle-blur"
                start="top-right"
                className="text-ink-2 hover:text-ink bg-accent size-10 cursor-pointer rounded-lg shadow-[inset_0_0_0_1px_var(--color-line)] transition-[color,box-shadow] duration-160 hover:shadow-[inset_0_0_0_1px_var(--color-line-strong)]"
                iconClassName="size-[18px]"
                labels={LABELS[lang]}
            />
        </ThemeProvider>
    );
}
