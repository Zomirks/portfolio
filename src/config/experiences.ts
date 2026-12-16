export type YearMonth = `${number}-${number}`;

export type Experience = {
    title: string;
    type: 'Freelance' | 'CDI' | 'CDD' | 'Alternance' | 'Stage';
    company: string;
    location?: string;
    link?: string;
    startDate: YearMonth;
    endDate?: YearMonth;
    description?: string;
    highlights?: string[];
    stacks: string[];
};

export const experiences: Experience[] = [
    {
        title: 'Développeur Web',
        type: 'Stage',
        company: 'Toastate',
        location: 'Strasbourg',
        link: 'https://www.linkedin.com/company/toastate-com/',
        startDate: '2017-04',
        endDate: '2017-06',
        description:
            "Back-office pour une chaîne d'hôtels, qui ouvrait sa salle de sport aux personnes extérieures à l'hôtel.",
        highlights: [
            "Modules du back-office développés en JavaScript, à partir d'appels à une API REST",
            'Architecture MVC (Modèle, Vue, Contrôleur)',
        ],
        stacks: ['API REST', 'Git', 'HTML', 'CSS', 'SASS', 'Bootstrap', 'JavaScript'],
    },
    {
        title: 'Développeur Web',
        type: 'Alternance',
        company: 'Animaweb',
        location: 'Strasbourg',
        link: 'https://www.animaweb.fr/',
        startDate: '2017-09',
        endDate: '2018-08',
        description:
            "Licence professionnelle en alternance : mes premiers sites mis en ligne, sur WordPress et sur le CMS maison de l'agence.",
        highlights: [
            'Sites vitrines WordPress avec des thèmes développés sur mesure',
            'Mises à jour et évolutions de sites WordPress existants',
            "Sites sur le CMS maison de l'agence, développé en CakePHP",
            'Cahiers de formation pour aider les clients à prendre en main leur site',
        ],
        stacks: ['WordPress', 'PHP', 'CakePHP', 'HTML', 'CSS', 'SASS', 'Bootstrap', 'JavaScript'],
    },
    {
        title: 'Développeur Web',
        type: 'CDI',
        company: 'Animaweb',
        location: 'Strasbourg',
        link: 'https://www.animaweb.fr/',
        startDate: '2018-09',
        endDate: '2024-08',
        description:
            'Agence web à Strasbourg, où chaque développeur menait ses projets seul, du premier échange avec le client à la maintenance.',
        highlights: [
            "ERP interne conçu et développé seul (besoins, base de données, back-end et front-end), utilisé chaque jour par l'équipe, puis migré de CakePHP vers Laravel alors qu'il était en production",
            'Une trentaine de sites WordPress et WooCommerce sur mesure, sans page builder, de la maquette à la mise en production',
            'Boutiques sur le CMS e-commerce maison (CakePHP) : modules spécifiques par client et migration du back-office vers la v2',
            '2 boutiques PrestaShop 1.7 livrées clés en main',
            "Migration des sites de l'agence de PHP 5 vers PHP 7, lors d'un changement de serveur",
            'Scores Lighthouse de 90+ en Performance, Accessibilité, Bonnes pratiques et SEO à la mise en ligne',
            'Projets menés seul de A à Z, en lien direct avec les clients : analyse du besoin, livraison, maintenance et support',
            'Création de visuels pour les clients : réseaux sociaux, sites et print (cartes de visite)',
            'Formations Laravel et WooCommerce suivies dans le cadre du poste',
        ],
        stacks: [
            'PHP',
            'Laravel',
            'CakePHP',
            'JavaScript',
            'MySQL',
            'WordPress',
            'WooCommerce',
            'PrestaShop',
            'Git',
            'GitLab',
            'HTML',
            'CSS',
            'Bootstrap',
            'Vite.js',
        ],
    },
    {
        title: 'Développeur Fullstack Freelance',
        type: 'Freelance',
        company: 'Cyril Fischer EI',
        location: 'Strasbourg',
        startDate: '2026-05',
        description:
            "Applications web, sites et supports de communication pour les indépendants et les entreprises, et renfort d'équipes de développement.",
        highlights: [
            'Applications web sur mesure : back-offices, outils métier et API (Laravel, React, TypeScript, Next.js)',
            "Renfort d'équipes de développement sur des projets Laravel ou React, sur place ou à distance",
            'Sites vitrines et boutiques en ligne sur mesure (WordPress et WooCommerce)',
            'Visuels pour les réseaux sociaux, cartes de visite et flyers',
            'Création et optimisation de fiches Google et de comptes réseaux sociaux professionnels (Facebook, Instagram)',
            'Signatures mail HTML',
            'Hébergement, nom de domaine et maintenance des sites',
        ],
        stacks: ['Laravel', 'React', 'TypeScript', 'Next.js', 'PHP', 'WordPress', 'WooCommerce'],
    },
];
