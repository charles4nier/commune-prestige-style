import { TreePine } from 'lucide-react';
import PageHeader from '@shared/components/PageHeader';

export default function Page() {
	return (
		<PageHeader
			breadcrumb="Cadre de vie"
			eyebrowIcon={TreePine}
			eyebrow="Vivre à la commune"
			title="Cadre de vie"
			subtitle={<>Nature, environnement et qualité de vie :<br />ce qui fait la richesse du territoire.</>}
		/>
	);
}
