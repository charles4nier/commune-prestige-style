import { Trophy } from 'lucide-react';
import PageHeader from '@shared/components/PageHeader';

export default function Page() {
	return (
		<PageHeader
			breadcrumb="Sports & loisirs"
			eyebrowIcon={Trophy}
			eyebrow="Vivre à la commune"
			title="Sports & loisirs"
			subtitle={<>Équipements sportifs, clubs et activités de loisirs<br />pour tous les habitants de la commune.</>}
		/>
	);
}
