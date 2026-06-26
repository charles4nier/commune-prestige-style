import { BarChart3 } from 'lucide-react';
import PageHeader from '@shared/components/PageHeader';

export default function Page() {
	return (
		<PageHeader
			breadcrumb="Budget & projets"
			eyebrowIcon={BarChart3}
			eyebrow="Votre mairie"
			title="Budget & projets"
			subtitle="Transparence financière et projets d'investissement de la commune."
		/>
	);
}
