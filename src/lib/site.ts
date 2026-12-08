export const languages = ['en', 'es'] as const;
export type Language = (typeof languages)[number];

export const site = {
  name: 'Alex Pallottini',
  publicUrl: 'https://alexpallottini.github.io/Portfolio/',
  email: 'pallottinialex2021@gmail.com',
  github: 'https://github.com/AlexPallottini',
  linkedin: 'https://www.linkedin.com/in/alex-pallottini',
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

export function publicUrl(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const relative = base && (path === base || path.startsWith(`${base}/`)) ? path.slice(base.length) : path;
  return new URL(relative.replace(/^\/+/, ''), site.publicUrl).href;
}

type SocialImage = { src: string; alt: string; width?: number; height?: number; type?: string };

const defaultSocialImage: SocialImage = {
  src: 'media/social/portfolio.png',
  alt: 'Alex Pallottini — Software Developer. Backend, Automation, Systems Integration.',
  width: 1200,
  height: 627,
  type: 'image/png',
};

const socialImageOverrides: Record<string, Omit<SocialImage, 'alt'>> = {
  'media/projects/miyu/miyu-dashboard.png': {
    src: 'media/projects/miyu/miyu-dashboard.png', width: 1920, height: 1080, type: 'image/png',
  },
  'media/projects/series-calendar/week-dark.webp': {
    src: 'media/social/series-calendar.png', width: 1362, height: 832, type: 'image/png',
  },
};

export function socialImageFor(language: Language, cover?: { src: string; alt: string }): SocialImage {
  if (!cover) return language === 'en' ? defaultSocialImage : {
    ...defaultSocialImage,
    alt: 'Alex Pallottini — Desarrollador de Software. Backend, Automatización e Integración de sistemas.',
  };
  const override = socialImageOverrides[cover.src];
  return override ? { ...cover, ...override } : cover;
}

export function contactLinks(language: Language) {
  return [
    { label: 'Email', href: site.email ? `mailto:${site.email}` : '' },
    { label: 'GitHub', href: site.github },
    { label: 'LinkedIn', href: site.linkedin },
    { label: language === 'en' ? 'Download resume' : 'Descargar CV', href: site.resume[language] ? assetPath(site.resume[language]) : '' },
  ].filter(link => link.href);
}
