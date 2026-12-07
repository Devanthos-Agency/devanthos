import { DraggableCardBody, DraggableCardContainer } from '../ui/draggable-card';
import { cn } from '@/lib/utils';

interface Card {
    title: string;
    description?: string;
    image?: {
        src: string;
        alt: string;
    };
}

const cardPositions = [
    'absolute top-16 left-[4%] z-10 origin-bottom rotate-[-14deg] sm:left-[8%] md:left-[12%] lg:top-12 lg:left-[14%]',
    'absolute top-4 left-1/2 z-30 origin-bottom -translate-x-1/2 rotate-[3deg] sm:top-2 lg:top-0',
    'absolute top-16 right-[4%] z-10 origin-bottom rotate-[14deg] sm:right-[8%] md:right-[12%] lg:top-12 lg:right-[14%]',
] as const;

export default function DraggableCardSection({ cards }: { cards: Card[] }) {
    return (
        <div className="flex w-full justify-center">
            <DraggableCardContainer className="relative flex min-h-112 w-full max-w-4xl items-center justify-center sm:min-h-120 lg:min-h-128">
                {cards.length === 0 && (
                    <p className="text-muted-foreground absolute top-1/2 left-1/2 z-10 max-w-sm -translate-x-1/2 -translate-y-1/2 text-center text-4xl">
                        Add cards to get started
                    </p>
                )}
                <div className="relative mx-auto h-full min-h-104 w-full max-w-3xl">
                    {cards.map((card, index) => (
                        <DraggableCardBody
                            key={card.title}
                            className={cn(
                                cardPositions[index % cardPositions.length],
                                'bg-muted scale-90 overflow-hidden rounded-2xl p-0 pb-4 sm:scale-95 lg:scale-100'
                            )}>
                            {card.image && (
                                <img
                                    src={card.image.src}
                                    alt={card.image.alt}
                                    loading={index === 0 ? 'eager' : 'lazy'}
                                    fetchPriority={index === 0 ? 'high' : 'auto'}
                                    decoding="async"
                                    className="pointer-events-none relative z-10 aspect-3/4 w-full object-cover"
                                />
                            )}
                            <div className="px-4">
                                <h2 className="mt-4 text-center text-xl tracking-tighter">
                                    {card.title}
                                </h2>
                                {card.description && (
                                    <p className="text-muted-foreground mt-2 line-clamp-2 text-center text-sm text-pretty">
                                        {card.description}
                                    </p>
                                )}
                            </div>
                        </DraggableCardBody>
                    ))}
                </div>
            </DraggableCardContainer>
        </div>
    );
}
