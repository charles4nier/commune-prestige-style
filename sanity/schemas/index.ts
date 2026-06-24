import { SchemaTypeDefinition } from 'sanity';

const actualite: SchemaTypeDefinition = {
	name: 'actualite',
	title: 'Actualité',
	type: 'document',
	fields: [
		{ name: 'titre',   title: 'Titre',       type: 'string' },
		{ name: 'slug',    title: 'Slug',         type: 'slug', options: { source: 'titre' } },
		{ name: 'date',    title: 'Date',         type: 'date' },
		{ name: 'categorie', title: 'Catégorie', type: 'string' },
		{ name: 'resume',  title: 'Résumé',       type: 'text' },
		{ name: 'contenu', title: 'Contenu',      type: 'array', of: [{ type: 'block' }] },
		{ name: 'image',   title: 'Image',        type: 'image', options: { hotspot: true } },
	]
};

const page: SchemaTypeDefinition = {
	name: 'page',
	title: 'Page',
	type: 'document',
	fields: [
		{ name: 'titre',   title: 'Titre',   type: 'string' },
		{ name: 'slug',    title: 'Slug',    type: 'slug', options: { source: 'titre' } },
		{ name: 'contenu', title: 'Contenu', type: 'array', of: [{ type: 'block' }] },
	]
};

export const schemaTypes = [actualite, page];
