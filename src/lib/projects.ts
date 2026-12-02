import { getCollection, type CollectionEntry } from 'astro:content';
import type { Language } from './site';

export type Project = CollectionEntry<'projects'>;

export async function projectsFor(language: Language) {
  const entries = await getCollection('projects');
  const visible = entries.filter(({ data }) => data.language === language && (data.published && !data.example || import.meta.env.DEV && data.example));
  const slugs = new Set<string>();
  for (const { data } of visible) {
    if (slugs.has(data.slug)) throw new Error(`Duplicate project slug: ${language}/${data.slug}`);
    slugs.add(data.slug);
  }
  return visible.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export function featuredProjects(projects: Project[]) {
  return projects.filter(project => project.data.featured).slice(0, 4);
}
