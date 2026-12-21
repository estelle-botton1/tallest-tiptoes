const SITE = new URL('https://www.tallest-tiptoes.com');
const SANITY = 'https://ljo6lofs.apicdn.sanity.io/v2024-01-01/data/query/production';
const ID = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}$/;
const CONTENT = {
  guide: { path: '/the-guide', description: 'preview' },
  outfit: { path: '/the-edit', description: 'note' },
};

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (value) => value.replace(/[&<>"']/g, (c) => entities[c]);
const clean = (value, limit) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, limit) : '';

function photo(raw) {
  if (typeof raw !== 'string') return '';
  try {
    const url = new URL(raw);
    if (url.origin !== 'https://cdn.sanity.io' || url.username || url.password || !url.pathname.startsWith('/images/ljo6lofs/production/')) return '';
    url.search = new URLSearchParams({ w: '1200', fit: 'max', fm: 'jpg', q: '85' }).toString();
    url.hash = '';
    return url.href;
  } catch {
    return '';
  }
}

async function article(kind, id) {
  const url = new URL(SANITY);
  const bodyPhoto = kind === 'guide' ? ', "bodyPhoto": body[_type == "image" && defined(asset->_id)][0].asset->url' : '';
  url.searchParams.set('query', `*[_type == $kind && _id == $id && !(_id in path("drafts.**")) && !(_id in path("versions.**"))][0]{title, "description": ${CONTENT[kind].description}, "primary": image.asset->url, "other": images[defined(asset->_id)][0].asset->url${bodyPhoto}}`);
  url.searchParams.set('$kind', JSON.stringify(kind));
  url.searchParams.set('$id', JSON.stringify(id));
  const response = await fetch(url, { signal: AbortSignal.timeout(2500), redirect: 'error' });
  return response.ok ? (await response.json()).result : null;
}

async function shell() {
  // The root is the deployed Vite shell. It does not route through this handler.
  const response = await fetch(SITE.href, { signal: AbortSignal.timeout(4500), redirect: 'error' });
  if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) throw new Error('Site shell unavailable');
  const html = await response.text();
  if (!/<\/head\s*>/i.test(html) || !/id=["']root["']/.test(html)) throw new Error('Unexpected site shell');
  return html;
}

function withMetadata(html, record, kind, id) {
  const title = clean(record?.title, 220);
  if (!title) return html;
  const image = [record.primary, record.other, record.bodyPhoto].map(photo).find(Boolean);
  const url = new URL(CONTENT[kind].path, SITE);
  url.searchParams.set(kind, id);
  const tags = [
    ['og:type', 'article'], ['og:site_name', 'Tallest Tiptoes'], ['og:title', title], ['og:url', url.href],
  ];
  const description = clean(record.description, 200);
  if (description) tags.push(['og:description', description]);
  if (image) tags.push(['og:image', image], ['og:image:type', 'image/jpeg'], ['og:image:alt', title]);
  const twitter = [['twitter:card', image ? 'summary_large_image' : 'summary'], ['twitter:title', title]];
  if (description) twitter.push(['twitter:description', description]);
  if (image) twitter.push(['twitter:image', image], ['twitter:image:alt', title]);
  return html
    .replace(/<title>[^<]*<\/title>/i, () => `<title>${escape(title)} | Tallest Tiptoes</title>`)
    .replace(/<\/head\s*>/i, (closing) => '\n' + [
      ...tags.map(([key, value]) => `<meta property="${key}" content="${escape(value)}">`),
      ...twitter.map(([key, value]) => `<meta name="${key}" content="${escape(value)}">`),
      `<link rel="canonical" href="${escape(url.href)}">`,
    ].join('\n') + '\n' + closing);
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).setHeader('Allow', 'GET, HEAD').end();
  }
  const kind = req.query?.kind;
  const id = req.query?.entry;
  const valid = (kind === 'guide' || kind === 'outfit') && typeof id === 'string' && ID.test(id);
  res.setHeader('Cache-Control', 'no-store');
  try {
    const [html, record] = await Promise.all([shell(), valid ? article(kind, id).catch(() => null) : null]);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200);
    return req.method === 'HEAD' ? res.end() : res.send(withMetadata(html, record, kind, id));
  } catch {
    // Keep the browser on the same deep link if the static shell cannot be reached.
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Retry-After', '10');
    return res.status(503).end(req.method === 'HEAD' ? undefined : 'This page is temporarily unavailable. Please try again.');
  }
}
