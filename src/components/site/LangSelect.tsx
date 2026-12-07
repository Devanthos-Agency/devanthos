import { Globe } from 'lucide-react';
import {
    MorphSelect,
    MorphSelectContent,
    MorphSelectItem,
    MorphSelectTrigger,
    MorphSelectValue,
} from '@/components/motion/select-morph';
import type { Lang } from '@/i18n';

interface Props {
    lang: Lang;
    label: string;
    items: { lang: Lang; href: string }[];
}

// beui.dev select/morph as the navbar language switcher; picking navigates to that locale's URL.
export default function LangSelect({ lang, label, items }: Props) {
    return (
        <MorphSelect
            value={items.find((i) => i.lang === lang)?.href}
            onValueChange={(href) => (location.href = href)}
            className="w-[88px]">
            <MorphSelectTrigger className="bg-accent text-ink-2 hover:border-line-strong hover:text-ink h-10 gap-1.5 px-3 font-mono text-xs font-medium">
                <span className="flex items-center gap-1.5">
                    <span className="sr-only">{label}: </span>
                    <Globe aria-hidden className="size-3.5" />
                    <MorphSelectValue placeholder={lang.toUpperCase()} className="text-inherit" />
                </span>
            </MorphSelectTrigger>
            <MorphSelectContent className="[&_button]:font-mono [&_button]:text-xs [&_button]:font-medium">
                {items.map((i) => (
                    <MorphSelectItem key={i.lang} value={i.href}>
                        {i.lang.toUpperCase()}
                    </MorphSelectItem>
                ))}
            </MorphSelectContent>
        </MorphSelect>
    );
}
