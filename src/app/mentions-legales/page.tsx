import type { Metadata } from 'next';
import Link from 'next/link';
import { IconArrowLeft } from '@tabler/icons-react';

import Footer from '@/components/shared/Footer';
import { legal } from '@/config/legal';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
    title: `Mentions légales | ${siteConfig.name}`,
    description: `Éditeur, hébergeur, données personnelles et cookies du site de ${siteConfig.name}.`,
    alternates: { canonical: '/mentions-legales' },
    robots: { index: false, follow: true },
};

const email = `${siteConfig.email.user}@${siteConfig.email.domain}`;

const updatedAt = new Date(legal.updatedAt).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
});

const linkClass =
    'underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-foreground';

export default function LegalNotice() {
    const { publisher, host } = legal;

    const publisherRows = [
        { label: 'Dénomination', value: publisher.tradeName },
        { label: 'Statut', value: 'Entrepreneur individuel (micro-entreprise)' },
        { label: 'Adresse', value: publisher.address },
        {
            label: 'Téléphone',
            value: (
                <a
                    href={`tel:${publisher.phone.replace(/\D/g, '').replace(/^0/, '+33')}`}
                    className={linkClass}
                >
                    {publisher.phone}
                </a>
            ),
        },
        {
            label: 'E-mail',
            value: (
                <a href={`mailto:${email}`} className={linkClass}>
                    {email}
                </a>
            ),
        },
        { label: 'SIREN', value: publisher.siren },
        { label: 'Immatriculation', value: publisher.registry },
        { label: 'TVA', value: publisher.vat },
        { label: 'Directeur de la publication', value: publisher.name },
    ];

    return (
        <>
            <article className="mx-auto w-full max-w-3xl px-6 py-16 md:py-24">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-foreground-muted transition-colors hover:text-foreground"
                >
                    <IconArrowLeft size={20} aria-hidden="true" />
                    Retour à l&apos;accueil
                </Link>

                <h1 className="mt-10 text-4xl italic md:text-5xl">Mentions légales</h1>
                <p className="mt-3 text-sm text-foreground-muted">
                    Dernière mise à jour : {updatedAt}
                </p>

                <section className="mt-14">
                    <h2 className="text-2xl italic">Éditeur</h2>
                    <p className="mt-4 leading-relaxed">
                        Ce site est édité par {publisher.name}, entrepreneur individuel.
                    </p>
                    <dl className="mt-6 divide-y divide-line border-y border-line">
                        {publisherRows.map((row) => (
                            <div
                                key={row.label}
                                className="grid gap-1 py-3 md:grid-cols-[14rem_1fr] md:gap-6"
                            >
                                <dt className="text-foreground-muted">{row.label}</dt>
                                <dd>{row.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="mt-14">
                    <h2 className="text-2xl italic">Hébergeur</h2>
                    <p className="mt-4 leading-relaxed">
                        Le site est hébergé par {host.name}, {host.address}
                        {host.phone && <>, téléphone : {host.phone}</>} (
                        <a href={host.website} className={linkClass}>
                            {host.website.replace('https://', '')}
                        </a>
                        ).
                    </p>
                </section>

                <section className="mt-14">
                    <h2 className="text-2xl italic">Propriété intellectuelle</h2>
                    <p className="mt-4 leading-relaxed">
                        Les textes, les photos et le logo de ce site appartiennent à{' '}
                        {publisher.name}. Leur reproduction, même partielle, demande son accord
                        écrit. Le code source est consultable sur{' '}
                        <a href={legal.sourceCode} className={linkClass}>
                            GitHub
                        </a>
                        .
                    </p>
                </section>

                <section className="mt-14">
                    <h2 className="text-2xl italic">Données personnelles</h2>
                    <p className="mt-4 leading-relaxed">
                        Le responsable du traitement est {publisher.tradeName}, joignable aux
                        coordonnées ci-dessus. Aucune donnée n&apos;est vendue ni utilisée à des
                        fins publicitaires.
                    </p>

                    <h3 className="mt-8 text-xl">Si vous m&apos;écrivez</h3>
                    <p className="mt-3 leading-relaxed">
                        Je garde votre adresse e-mail et vos messages tant qu&apos;ils servent à
                        notre échange ou à notre relation professionnelle, et, si nous travaillons
                        ensemble, le temps imposé par mes obligations légales (comptabilité,
                        litiges). Vous pouvez demander leur suppression à tout moment. Ce traitement
                        repose sur mon intérêt légitime à répondre aux demandes que je reçois. La
                        messagerie est hébergée par Infomaniak, en Suisse.
                    </p>

                    <h3 className="mt-8 text-xl">Mesure d&apos;audience</h3>
                    <p className="mt-3 leading-relaxed">
                        Le site utilise Vercel Web Analytics et Vercel Speed Insights pour compter
                        les visites et mesurer la vitesse d&apos;affichage des pages. Ils
                        n&apos;utilisent pas de cookie. Ils enregistrent la page vue, la page
                        d&apos;origine, une localisation approximative (pays, région, ville), le
                        système, le navigateur et le type d&apos;appareil, sans votre adresse IP.
                        Une visite est reconnue grâce à une empreinte calculée à partir de la
                        requête, effacée au bout de 24 heures. Ce traitement repose sur mon intérêt
                        légitime à connaître la fréquentation du site.
                    </p>
                    <p className="mt-3 leading-relaxed">
                        Comme tout hébergeur, Vercel enregistre aussi l&apos;adresse IP et les
                        requêtes reçues pour faire fonctionner et protéger le site. Ces données sont
                        traitées par {host.name}, société américaine, selon sa{' '}
                        <a href={host.privacy} className={linkClass}>
                            politique de confidentialité
                        </a>
                        .
                    </p>

                    <h3 className="mt-8 text-xl">Vos droits</h3>
                    <p className="mt-3 leading-relaxed">
                        Vous pouvez demander l&apos;accès à vos données, leur correction ou leur
                        suppression, ou vous opposer à leur traitement, en écrivant à{' '}
                        <a href={`mailto:${email}`} className={linkClass}>
                            {email}
                        </a>
                        . Je réponds sous un mois. Si ma réponse ne vous convient pas, vous pouvez
                        déposer une réclamation auprès de la{' '}
                        <a href="https://www.cnil.fr/fr/plaintes" className={linkClass}>
                            CNIL
                        </a>
                        .
                    </p>
                </section>

                <section className="mt-14">
                    <h2 className="text-2xl italic">Cookies</h2>
                    <p className="mt-4 leading-relaxed">
                        Ce site ne dépose aucun cookie. Il n&apos;affiche donc pas de bandeau de
                        consentement.
                    </p>
                </section>
            </article>

            <Footer />
        </>
    );
}
