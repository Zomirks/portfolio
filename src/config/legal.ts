export type LegalInfo = {
    updatedAt: string;
    publisher: {
        name: string;
        tradeName: string;
        address: string;
        phone: string;
        siren: string;
        registry: string;
        vat: string;
    };
    host: {
        name: string;
        address: string;
        phone?: string;
        website: string;
        privacy: string;
    };
    sourceCode: string;
};

export const legal: LegalInfo = {
    updatedAt: '2026-12-09',
    publisher: {
        name: 'Cyril Fischer',
        tradeName: 'Cyril Fischer EI',
        address: '14 rue du Château, 67240 Schirrhoffen',
        phone: '06 64 67 00 87',
        siren: '104 787 239',
        registry: 'Registre national des entreprises (RNE)',
        vat: 'TVA non applicable, article 293 B du CGI',
    },
    host: {
        name: 'Vercel Inc.',
        address: '440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis',
        website: 'https://vercel.com',
        privacy: 'https://vercel.com/legal/privacy-policy',
    },
    sourceCode: 'https://github.com/Zomirks/portfolio',
};
