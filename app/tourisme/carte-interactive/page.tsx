import type { Metadata } from 'next';
import { generatePageMetadata } from '@shared/config/seo';
import CarteInteractivePage from '@features/carte';

export const metadata: Metadata = generatePageMetadata({
	title: 'Carte interactive',
	description: 'Explorez notre commune grâce à la carte interactive — points d\'intérêt, hébergements et sentiers.',
	path: '/tourisme/carte-interactive',
});

type PageProps = {
	searchParams: { category?: string; id?: string };
};

export default function Page({ searchParams }: PageProps) {
	return <CarteInteractivePage initialId={searchParams.id} />;
}
