import { LinkedinIcon } from '@components/ui/linkedin';
import { GithubIcon } from '@components/ui/github';

export const siteConfig = {
    name: 'Cyril Fischer',
    job: 'Développeur Fullstack',
    description:
        'Je développe des applications web avec Laravel et React, après 7 ans passés à créer des sites et des outils en PHP dans une agence à Strasbourg.',
    location: 'Strasbourg, Grand Est, France',
    url: 'https://www.cyril-fischer.com',
    cv: {
        href: '/cv-cyril-fischer-developpeur-fullstack.pdf',
        label: 'Télécharger mon CV',
    },
    email: {
        user: 'contact',
        domain: 'cyril-fischer.com',
    },
    nav: [
        { label: 'À propos', href: '/#about' },
        { label: 'Expériences', href: '/#experiences' },
        { label: 'Formations', href: '/#formations' },
    ],
    socials: [
        {
            label: 'Github',
            href: 'https://github.com/Zomirks',
            icon: GithubIcon,
        },
        {
            label: 'LinkedIn',
            href: 'https://www.linkedin.com/in/cyril-fischer/',
            icon: LinkedinIcon,
        },
    ],
    bio: [
        "Pendant 7 ans chez Animaweb, une agence web, j'ai conçu seul l'ERP interne de l'agence en CakePHP, puis je l'ai migré vers Laravel alors qu'il était en production. J'y ai aussi livré une trentaine de sites WordPress et WooCommerce sur mesure, des boutiques sur notre CMS e-commerce maison ainsi que 2 boutiques PrestaShop.",
        "Je continue à développer mes propres applications avec Laravel, et avec React et Next.js depuis 2025, avec des tests unitaires et un déploiement automatique grâce à GitHub Actions. Je cherche maintenant à faire évoluer une application sur la durée, au sein d'une équipe de développement.",
    ],
    skills: [
        'PHP',
        'Laravel',
        'React',
        'TypeScript',
        'Next.js',
        'JavaScript',
        'MySQL',
        'PostgreSQL',
        'WordPress',
        'WooCommerce',
    ],
    languages: [
        { name: 'Français', level: 'Langue maternelle' },
        { name: 'Anglais', level: 'Professionnel' },
        { name: 'Allemand', level: 'Bases' },
    ],
} as const;
