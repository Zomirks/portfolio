import { IconBrandGithub, IconBrandLinkedin } from '@tabler/icons-react';

export const siteConfig = {
    name: 'Cyril Fischer',
    job: 'Développeur Fullstack',
    description:
        "Développeur web depuis 2017, en PHP et JavaScript. J'ai passé 7 ans en agence web, et je développe aujourd'hui mes applications avec Laravel, React et Next.js.",
    location: 'Strasbourg, Alsace, France',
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
        { label: 'À propos', href: '#about' },
        { label: 'Expériences', href: '#experiences' },
        { label: 'Certifications', href: '#certifications' },
    ],
    socials: [
        { label: 'Github', href: 'https://github.com/Zomirks', icon: IconBrandGithub },
        {
            label: 'LinkedIn',
            href: 'https://www.linkedin.com/in/cyril-fischer/',
            icon: IconBrandLinkedin,
        },
    ],
    bio: [
        "Pendant 7 ans chez Animaweb, une agence web, j'ai conçu seul l'ERP interne de l'agence en CakePHP, puis je l'ai migré vers Laravel alors qu'il était en production. J'y ai aussi livré une trentaine de sites WordPress et WooCommerce sur mesure, des boutiques sur notre CMS e-commerce maison ainsi que 2 boutiques PrestaShop.",
        "Depuis 2025, je développe mes propres applications en React, TypeScript et Next.js, ou en Laravel avec Inertia, avec des tests unitaires et un déploiement automatique. Je cherche maintenant à faire évoluer une application sur la durée, au sein d'une équipe de développement.",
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
