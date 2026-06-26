import { Building2 } from 'lucide-react';
import PageHeader from '@shared/components/PageHeader';

export default function Page() {
	return (
		<PageHeader
			breadcrumb="Services municipaux"
			eyebrowIcon={Building2}
			eyebrow="Votre mairie"
			title="Services municipaux"
			subtitle="L'ensemble des services municipaux à votre disposition."
		/>
	);
}
