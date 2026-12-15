import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';

const GAP = 32; // distance between two dots in px, same value as `.dot-grid` in globals.css
const LIT_RATIO = 0.15; // share of the dots each layer lights up

// One layer = one random set of dots pulsing at its own rhythm.
// Tile sizes (in dots) and durations (in seconds) all differ, so the layers never line up.
const LAYERS = [
    { cols: 13, rows: 9, duration: 4.3 },
    { cols: 11, rows: 7, duration: 5.7 },
    { cols: 17, rows: 11, duration: 3.6 },
    { cols: 9, rows: 13, duration: 6.4 },
    { cols: 15, rows: 7, duration: 4.9 },
    { cols: 7, rows: 15, duration: 5.2 },
];

// Seeded random generator (mulberry32): the same dots on the server and the client.
function createRandom(seed: number) {
    let state = seed;
    return () => {
        state = (state + 0x6d2b79f5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function layerStyle(
    { cols, rows, duration }: (typeof LAYERS)[number],
    index: number
): CSSProperties {
    const random = createRandom(index + 1);
    const spots: string[] = [];

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            if (random() < LIT_RATIO) {
                const x = col * GAP + GAP / 2;
                const y = row * GAP + GAP / 2;
                spots.push(`radial-gradient(circle at ${x}px ${y}px, #000 4px, transparent 5px)`);
            }
        }
    }

    return {
        maskImage: spots.join(',') || 'linear-gradient(transparent, transparent)',
        maskSize: `${cols * GAP}px ${rows * GAP}px`,
        animationDuration: `${duration}s`,
        animationDelay: `${(-duration * index) / LAYERS.length}s`, // layers start at different moments
    };
}

export function DotField({ className }: { className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                'pointer-events-none absolute inset-0 -z-10 text-foreground-muted/80 opacity-30',
                'mask-[radial-gradient(400px_circle_at_center,white,transparent)]',
                'sm:mask-[radial-gradient(600px_circle_at_center,white,transparent)]',
                'md:mask-[radial-gradient(800px_circle_at_center,white,transparent)]',
                className
            )}
        >
            <div className="dot-grid" />
            {LAYERS.map((layer, index) => (
                <div key={index} className="dot-grid dot-glow" style={layerStyle(layer, index)} />
            ))}
        </div>
    );
}
