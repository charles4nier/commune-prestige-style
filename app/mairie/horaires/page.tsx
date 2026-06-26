import { Clock } from 'lucide-react';
import PageHeader from '@shared/components/PageHeader';

export default function Page() {
	return (
		<PageHeader
			breadcrumb="Horaires & informations"
			eyebrowIcon={Clock}
			eyebrow="Votre mairie"
			title="Horaires & informations"
			subtitle={<>Retrouvez les horaires d'ouverture de la mairie<br />et toutes les informations pratiques.</>}
		/>
	);
}
