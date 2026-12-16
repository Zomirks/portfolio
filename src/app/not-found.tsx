import type { Metadata } from 'next';
import Link from 'next/link';
import { Caveat } from 'next/font/google';

import { DotField } from '@/components/ui/dot-field';

export const metadata: Metadata = {
    title: 'Page non trouvée',
    description: "La page que vous cherchez n'existe pas ou a été déplacée.",
    robots: { index: false },
};

const caveat = Caveat({
    variable: '--font-caveat',
    subsets: ['latin'],
    preload: false,
});

export default function NotFound() {
    return (
        <div className={`${caveat.variable} flex-1 flex flex-col items-center justify-center`}>
            <h1 className="text-6xl font-bold uppercase text-center">Erreur 404</h1>
            <p className="text-2xl mt-10">
                Page <span className="sr-only">non</span>
                <span className="relative inline-block align-baseline" aria-hidden="true">
                    <span className="font-caveat text-danger text-3xl leading-none">x</span>
                    <span className="absolute left-7 -top-7 -rotate-9 font-caveat text-danger text-3xl leading-none whitespace-nowrap">
                        non
                    </span>
                    <svg
                        className="absolute -top-3 left-0.5 text-danger pointer-events-none"
                        width="28"
                        height="28"
                        viewBox="0 0 28 28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M26 4 C 10 5, 5 15, 5 26" />
                        <path d="M2.5 20 L 5 26 L 7.5 20" />
                    </svg>
                </span>{' '}
                trouvée
            </p>

            <Link
                href="/"
                className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-line-strong hover:bg-foreground hover:text-background transition-colors"
            >
                Retourner à l&apos;accueil
            </Link>

            <DotField className="opacity-30" />
        </div>
    );
}
