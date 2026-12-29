// React Bits "Gradient ASCII" as a tier-coloured card background. Parent card needs `relative isolate overflow-hidden`.
import { useSyncExternalStore } from 'react';
import GradientASCII from '@/components/motion/GradientASCII';

const COLORS = {
    bronze: ['#6b3a1c', '#b8713a', '#e8ab78'],
    silver: ['#56606f', '#93a0b3', '#dde4ee'],
    gold: ['#8a5a00', '#d9a021', '#ffdc73'],
};
export type Tier = keyof typeof COLORS;

const onTheme = (cb: () => void) => {
    const o = new MutationObserver(cb);
    o.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    return () => o.disconnect();
};

export default function TierGlow({ tier }: { tier: Tier }) {
    // the shader draws ink on light and light on dark, so it has to know the theme
    const dark = useSyncExternalStore(onTheme, () => document.documentElement.dataset.theme === 'dark', () => false);
    return <GradientASCII colors={COLORS[tier]} lightMode={!dark} cellSize={14} speed={0.6} grain={0.03} variation={Object.keys(COLORS).indexOf(tier)} />;
}
