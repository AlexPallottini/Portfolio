import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
const base = (process.env.PORTFOLIO_BASE || '/').replace(/\/$/, '');
async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? filesIn(path.join(directory, entry.name)) : path.join(directory, entry.name)))).flat();
}

const files = await filesIn(root);
const home = await readFile(path.join(root, 'index.html'), 'utf8');
const spanish = await readFile(path.join(root, 'es/index.html'), 'utf8');
assert.match(home, /<html[^>]*lang="en"/);
assert.match(spanish, /<html[^>]*lang="es"/);
assert.match(home, /Alex Pallottini/);
assert.match(spanish, /Alex Pallottini/);
assert(!files.some(file => file.includes('example-project')), 'Example routes must not be published');

for (const [language, prefix, page, resume] of [
  ['en', '', home, 'Alex_Pallottini_Resume_EN.pdf'],
  ['es', 'es/', spanish, 'Alex_Pallottini_CV_ES.pdf'],
]) {
  const experience = await readFile(path.join(root, prefix, 'experience/mopc/index.html'), 'utf8');
  assert(experience.includes(`lang="${language}"`), `Incorrect experience language: ${language}`);
  assert(page.includes(`href="${base}/${prefix}experience/mopc/"`), `Missing experience link: ${language}`);
  assert(page.includes(`href="${base}/resume/${resume}"`), `Missing resume link: ${language}`);
  assert(page.includes('id="education"'), `Missing education section: ${language}`);
  for (const id of ['external-analytics', 'business-automation', 'batch-audio', 'outbound-voicebot', 'conversation-scoring']) {
    assert(experience.includes(`id="${id}"`) && experience.includes(`href="#${id}"`), `Missing case study: ${language}/${id}`);
  }
  const pdf = await readFile(path.join(root, 'resume', resume));
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', `Invalid resume PDF: ${language}`);
}

const seriesDownload = 'https://github.com/AlexPallottini/Series-Calendar/releases/latest/download/Series-Calendar-Windows.zip';
for (const [language, prefix, page] of [['en', '', home], ['es', 'es/', spanish]]) {
  const project = await readFile(path.join(root, prefix, 'projects/series-calendar/index.html'), 'utf8');
  const alternatePrefix = language === 'en' ? 'es/' : '';
  assert(project.includes(`lang="${language}"`), `Incorrect project language: ${language}`);
  assert(page.includes(`href="${base}/${prefix}projects/series-calendar/"`), `Missing featured project: ${language}`);
  assert(project.includes(`href="${base}/${alternatePrefix}projects/series-calendar/"`), `Missing project translation: ${language}`);
  assert(project.includes(`href="${seriesDownload}"`), `Missing Series Calendar download: ${language}`);
  for (const asset of ['week-dark.webp', 'today-dark.webp', 'week-light.webp', 'manage-series.webp', 'settings.webp', `architecture-${language}.svg`]) {
    assert(project.includes(`src="${base}/media/projects/series-calendar/${asset}"`), `Missing project asset: ${language}/${asset}`);
  }
}

const miyuMedia = 'media/projects/miyu/';
const miyuVideo = `${miyuMedia}Miyu_Technical_Showcase_V3.mp4`;
const video = await readFile(path.join(root, miyuVideo));
assert.equal(video.subarray(4, 8).toString(), 'ftyp', 'Invalid Miyu MP4');
for (const [language, prefix, page] of [['en', '', home], ['es', 'es/', spanish]]) {
  const project = await readFile(path.join(root, prefix, 'projects/miyu/index.html'), 'utf8');
  const catalog = await readFile(path.join(root, prefix, 'projects/index.html'), 'utf8');
  const series = await readFile(path.join(root, prefix, 'projects/series-calendar/index.html'), 'utf8');
  const alternatePrefix = language === 'en' ? 'es/' : '';
  const miyuHref = `href="${base}/${prefix}projects/miyu/"`;
  const seriesHref = `href="${base}/${prefix}projects/series-calendar/"`;
  for (const [name, listing] of [['home', page], ['catalog', catalog]]) {
    assert(listing.includes(miyuHref), `Missing Miyu card: ${language}/${name}`);
    assert(listing.includes(seriesHref) && listing.indexOf(miyuHref) < listing.indexOf(seriesHref), `Incorrect project order: ${language}/${name}`);
    assert(!/<video\b/i.test(listing), `Unexpected video player: ${language}/${name}`);
  }
  assert(project.includes(`lang="${language}"`), `Incorrect Miyu language: ${language}`);
  assert(project.includes(`href="${base}/${alternatePrefix}projects/miyu/"`), `Missing Miyu translation: ${language}`);
  assert(!project.includes('class="case-actions"'), `Unexpected application links: ${language}/miyu`);
  const players = project.match(/<video\b[^>]*>/gi) || [];
  assert.equal(players.length, 1, `Expected one Miyu video: ${language}`);
  const player = players[0];
  assert(player.includes(`src="${base}/${miyuVideo}"`), `Missing V3 video: ${language}`);
  assert(player.includes(`poster="${base}/${miyuMedia}miyu-dashboard.png"`), `Missing Miyu poster: ${language}`);
  assert(/\bcontrols(?:[\s=>])/.test(player) && player.includes('preload="none"') && !/\bautoplay(?:[\s=>])/.test(player), `Incorrect playback options: ${language}`);
  assert(!/<video\b/i.test(series), `Unexpected Series Calendar video: ${language}`);
  for (const timestamp of ['00:05', '00:39', '01:15', '02:08', '02:24', '03:24']) {
    assert(project.includes(timestamp), `Missing Miyu chapter: ${language}/${timestamp}`);
  }
  for (const asset of [`architecture-${language}.svg`, 'miyu-memory-updated.png', 'miyu-fault-tolerance.png', 'miyu-mood-evolution.png', 'miyu-relationship-evolution.png']) {
    assert(project.includes(`src="${base}/${miyuMedia}${asset}"`), `Missing Miyu gallery asset: ${language}/${asset}`);
  }
}

const publicSite = 'https://alexpallottini.github.io/Portfolio/';
const newLinkedIn = 'https://www.linkedin.com/in/alex-pallottini';
const socialAssets = {
  default: ['media/social/portfolio.png', 1200, 627],
  miyu: ['media/projects/miyu/miyu-dashboard.png', 1920, 1080],
  'series-calendar': ['media/social/series-calendar.png', 1362, 832],
};

function tagAttributes(tag) {
  return Object.fromEntries([...tag.matchAll(/\s+([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
    .map(([, key, double, single, bare]) => [key.toLowerCase(), double ?? single ?? bare]));
}

async function verifySocialMetadata(file, html) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  assert(head, `Missing head: ${relative}`);
  const tags = [...head.matchAll(/<(?:meta|link)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)].map(([tag]) => tagAttributes(tag));
  function meta(property, required = true) {
    const matches = tags.filter(tag => tag.property === property);
    assert.equal(matches.length, required ? 1 : 0, `Incorrect ${property} count: ${relative}`);
    if (required) assert(matches[0].content, `Missing ${property} content: ${relative}`);
    return matches[0]?.content;
  }
  assert.equal(meta('og:type'), 'website', `Incorrect og:type: ${relative}`);
  meta('og:title');
  meta('og:description');
  meta('og:image:alt');
  const isSpanish = relative.startsWith('es/');
  assert.equal(meta('og:locale'), isSpanish ? 'es_AR' : 'en_US', `Incorrect locale: ${relative}`);
  const canonical = tags.filter(tag => tag.rel === 'canonical');
  if (relative === '404.html') {
    assert.equal(canonical.length, 0, '404 should not declare a canonical URL');
    meta('og:url', false);
    meta('og:locale:alternate', false);
  } else {
    const route = relative.replace(/index\.html$/, '');
    const expected = new URL(route, publicSite).href;
    assert.equal(canonical.length, 1, `Incorrect canonical count: ${relative}`);
    assert.equal(canonical[0].href, expected, `Incorrect canonical: ${relative}`);
    assert.equal(meta('og:url'), expected, `Incorrect og:url: ${relative}`);
    const alternates = tags.filter(tag => tag.rel === 'alternate' && tag.hreflang);
    assert.equal(alternates.find(tag => tag.hreflang === (isSpanish ? 'es' : 'en'))?.href, expected, `Incorrect own hreflang: ${relative}`);
    const otherRoute = isSpanish ? route.slice(3) : `es/${route}`;
    const otherFile = path.join(root, otherRoute, 'index.html');
    if (files.includes(otherFile)) {
      assert.equal(meta('og:locale:alternate'), isSpanish ? 'en_US' : 'es_AR', `Incorrect alternate locale: ${relative}`);
      assert.equal(alternates.find(tag => tag.hreflang === (isSpanish ? 'en' : 'es'))?.href, new URL(otherRoute, publicSite).href, `Incorrect alternate hreflang: ${relative}`);
    }
  }
  const slug = relative.match(/^(?:es\/)?projects\/([^/]+)\/index\.html$/)?.[1];
  const expectedAsset = slug ? socialAssets[slug] : socialAssets.default;
  const image = meta('og:image');
  const imageUrl = new URL(image);
  assert.equal(imageUrl.protocol, 'https:', `Social image must use HTTPS: ${relative}`);
  if (expectedAsset) {
    const [asset, width, height] = expectedAsset;
    assert.equal(image, new URL(asset, publicSite).href, `Incorrect social image: ${relative}`);
    assert.equal(meta('og:image:type'), 'image/png', `Incorrect social image type: ${relative}`);
    assert.equal(meta('og:image:width'), String(width), `Incorrect social image width: ${relative}`);
    assert.equal(meta('og:image:height'), String(height), `Incorrect social image height: ${relative}`);
    const png = await readFile(path.join(root, asset));
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `Invalid social PNG: ${asset}`);
    assert.equal(png.readUInt32BE(16), width, `Incorrect PNG width: ${asset}`);
    assert.equal(png.readUInt32BE(20), height, `Incorrect PNG height: ${asset}`);
  }
  assert(!html.includes('linkedin.com/in/alex-pallottini-0b4287214'), `Old LinkedIn URL: ${relative}`);
  if (relative === 'index.html' || relative === 'es/index.html') {
    assert(html.includes(`href="${newLinkedIn}"`), `Missing new LinkedIn URL: ${relative}`);
  }
}

for (const file of files.filter(file => file.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  await verifySocialMetadata(file, html);
  assert(!html.includes('Local preview · example content'), `Example content leaked: ${file}`);
  assert(!html.includes('Vista local · contenido de ejemplo'), `Example content leaked: ${file}`);
  const attributes = html.matchAll(/\b(?:href|src|poster)="(\/[^"#?]*)(?:[?#][^"]*)?"/g);
  for (const [, url] of attributes) {
    if (url.startsWith('//')) continue;
    assert(!base || url === base || url.startsWith(`${base}/`), `URL outside base: ${url} in ${file}`);
    const target = path.resolve(root, `.${decodeURI(url.slice(base.length) || '/')}`);
    assert(target === root || target.startsWith(`${root}${path.sep}`), `Invalid asset path: ${url}`);
    const targetStat = await stat(target).catch(() => null);
    assert(targetStat, `Missing local path: ${url} in ${file}`);
    if (targetStat.isDirectory()) await stat(path.join(target, 'index.html'));
  }
}
console.log(`Verified ${files.filter(file => file.endsWith('.html')).length} HTML pages, local links and social metadata.`);
