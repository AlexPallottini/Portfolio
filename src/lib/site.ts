export const languages = ['en', 'es'] as const;
export type Language = (typeof languages)[number];

export const site = {
  name: 'Alex Pallottini',
  email: 'pallottinialex2021@gmail.com',
  github: 'https://github.com/AlexPallottini',
  linkedin: 'https://www.linkedin.com/in/alex-pallottini-0b4287214',
  resume: { en: 'resume/Alex_Pallottini_Resume_EN.pdf', es: 'resume/Alex_Pallottini_CV_ES.pdf' },
};

export function pathFor(language: Language, path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const suffix = path.replace(/^\/+|\/+$/g, '');
  return `${base}/${language === 'es' ? 'es/' : ''}${suffix ? `${suffix}/` : ''}`;
}

export function assetPath(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\/+/, '')}`;
}

export function contactLinks(language: Language) {
  return [
    { label: 'Email', href: site.email ? `mailto:${site.email}` : '' },
    { label: 'GitHub', href: site.github },
    { label: 'LinkedIn', href: site.linkedin },
    { label: language === 'en' ? 'Download resume' : 'Descargar CV', href: site.resume[language] ? assetPath(site.resume[language]) : '' },
  ].filter(link => link.href);
}
