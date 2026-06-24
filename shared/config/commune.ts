export const commune = {
	nom:         'Saint-Hilaire-Bonneval',
	departement: 'Haute-Vienne',
	codePostal:  '87260',
	codeInsee:   '87175',
	region:      'Limousin',
	population:  1022,

	adresse:     'Le Bourg, 87260 Saint-Hilaire-Bonneval',
	telephone:   '05 55 00 61 65',
	email:       'contact@saint-hilaire-bonneval.fr',
	horaires:    'Lun – Ven · 9h – 12h / 14h – 17h',

	maire:       'Monsieur le Maire',
	slogan:      'Entre rivières, forêts et patrimoine vivant.',

	facebook:    '',
	siteUrl:     process.env.NEXT_PUBLIC_SITE_URL || 'https://www.saint-hilaire-bonneval.fr',
} as const;
