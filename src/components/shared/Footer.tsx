import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="flex flex-col sm:flex-row items-center justify-center py-2 text-foreground-muted">
            <span>Pas de cookies ici</span>
            <span className="hidden sm:inline-block mx-2">|</span>
            <Link
                href="/mentions-legales"
                className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
                Mentions légales
            </Link>
            <span className="hidden sm:inline-block mx-2">|</span>
            <span>Tous droits réservés</span>
            <span className="hidden sm:inline-block mx-2">-</span>
            <span>Cyril Fischer</span>
        </footer>
    );
}
