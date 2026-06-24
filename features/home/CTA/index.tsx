import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './style.scss';

const CLASS_NAME = 'cta';

export default function CTA() {
	return (
		<section id="location" className={CLASS_NAME}>
			<div className={`${CLASS_NAME}__inner container`}>
				<div className={`${CLASS_NAME}__card`}>
					<div className={`${CLASS_NAME}__glow`} />

					<div className={`${CLASS_NAME}__text`}>
						<p className="eyebrow eyebrow--accent">Réservez votre événement</p>
						<h2 className={`${CLASS_NAME}__title`}>
							Location de salles <em>communales</em>
						</h2>
						<p className={`${CLASS_NAME}__desc`}>
							Mariage, anniversaire, réunion associative : nos salles s'adaptent à tous vos
							projets, dans un cadre chaleureux au cœur du village.
						</p>
						<Link href="/location-salle" className="btn-primary">
							Réserver une salle <ArrowRight size={16} />
						</Link>
					</div>

					<div className={`${CLASS_NAME}__images`}>
						<Image src="/village.jpg" alt="Salle des fêtes" width={300} height={300} loading="lazy" className={`${CLASS_NAME}__img ${CLASS_NAME}__img--a`} />
						<Image src="/lake.jpg"    alt="Espace extérieur"  width={300} height={300} loading="lazy" className={`${CLASS_NAME}__img ${CLASS_NAME}__img--b`} />
					</div>
				</div>
			</div>
		</section>
	);
}
