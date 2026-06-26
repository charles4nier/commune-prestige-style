import { Hammer } from 'lucide-react';
import PageHeader from '@shared/components/PageHeader';

export default function Page() {
	return (
		<PageHeader
			breadcrumb="Urbanisme"
			eyebrowIcon={Hammer}
			eyebrow="Votre mairie"
			title="Urbanisme"
			subtitle={<>Plan Local d'Urbanisme, permis de construire<br />et déclarations préalables de travaux.</>}
		/>
	);
}
