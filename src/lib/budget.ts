// Website estimate formula, shared by the /precios estimator and the BudgetForm island.
export type Timeline = 'urgent' | 'normal' | 'extended';
/** [price factor, days factor] */
const PACE: Record<Timeline, [number, number]> = { urgent: [1.3, 0.7], normal: [1, 1], extended: [0.9, 1.2] };
export const isTimeline = (v: string | null): v is Timeline => !!v && v in PACE;

export function estimate(basePrice: number, extras: number[], baseDays: number, timeline: Timeline) {
    const [price, days] = PACE[timeline];
    return {
        total: Math.round(extras.reduce((a, b) => a + b, basePrice) * price),
        days: Math.ceil(baseDays * days),
    };
}
