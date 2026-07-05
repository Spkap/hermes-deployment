import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const outRoot = path.join(root, 'hermes-agent-docs');
const base = 'https://hermes-agent.nousresearch.com';
const sitemapUrl = base + '/docs/sitemap.xml';
const llmsUrl = base + '/docs/assets/files/llms-full-04ee8aacb3095705ef23117b67e0238a.txt';

const dirs = [
  outRoot,
  path.join(outRoot, 'raw'),
  path.join(outRoot, 'text'),
  path.join(outRoot, 'indexes'),
];

function decodeEntities(value) {
  return value
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, decimal) => String.fromCodePoint(parseInt(decimal, 10)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function safeRelFromUrl(url) {
  const parsed = new URL(url);
  let rel = decodeURIComponent(parsed.pathname.replace(/^\/+/, ''));
  if (!rel || rel.endsWith('/')) rel += 'index';
  return rel.replace(/[<>:"|?*]/g, '_');
}

function extractHtmlText(html) {
  const main = html.match(/<main[\s\S]*?<\/main>/i);
  let source = main ? main[0] : html;

  source = source
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<pre[^>]*>/gi, '\n\n```\n')
    .replace(/<\/pre>/gi, '\n```\n\n')
    .replace(/<code[^>]*>/gi, '`')
    .replace(/<\/code>/gi, '`')
    .replace(/<h1[^>]*>/gi, '\n\n# ')
    .replace(/<h2[^>]*>/gi, '\n\n## ')
    .replace(/<h3[^>]*>/gi, '\n\n### ')
    .replace(/<h4[^>]*>/gi, '\n\n#### ')
    .replace(/<\/h[1-6]>/gi, '\n')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');

  return decodeEntities(source)
    .replace(/[ \t]+/g, ' ')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim() + '\n';
}

function extractTitle(html, fallbackUrl) {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1) return decodeEntities(h1[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (title) {
    return decodeEntities(title[1].replace(/\s+/g, ' '))
      .replace(/ \| Hermes Agent$/, '')
      .trim();
  }

  return fallbackUrl;
}

function csvCell(value) {
  return '"' + String(value ?? '').replace(/"/g, '""') + '"';
}

async function fetchBody(url) {
  const response = await fetch(url, {
    headers: { 'user-agent': 'Codex docs mirror/1.0' },
  });
  const buffer = Buffer.from(await response.arrayBuffer());
  return { response, buffer, text: buffer.toString('utf8') };
}

async function downloadPage(url) {
  const rel = safeRelFromUrl(url);
  const parsed = new URL(url);
  const isHtmlLike = !path.extname(parsed.pathname);
  const rawPath = path.join(outRoot, 'raw', rel + (isHtmlLike ? '.html' : ''));
  const textPath = path.join(outRoot, 'text', rel.replace(/\.[^.]+$/, '') + '.txt');

  const { response, buffer, text } = await fetchBody(url);
  await fs.mkdir(path.dirname(rawPath), { recursive: true });
  await fs.writeFile(rawPath, buffer);

  const contentType = response.headers.get('content-type') || '';
  let extracted = '';
  let title = url;

  if (contentType.includes('text/html') || isHtmlLike) {
    extracted = extractHtmlText(text);
    title = extractTitle(text, url);
  } else if (
    contentType.includes('text/') ||
    contentType.includes('xml') ||
    contentType.includes('json')
  ) {
    extracted = text;
    title = path.basename(parsed.pathname) || url;
  }

  if (extracted) {
    await fs.mkdir(path.dirname(textPath), { recursive: true });
    await fs.writeFile(textPath, extracted);
  }

  return {
    url,
    status: response.status,
    ok: response.ok,
    contentType,
    rawPath: path.relative(outRoot, rawPath),
    textPath: extracted ? path.relative(outRoot, textPath) : '',
    bytes: buffer.length,
    title,
  };
}

async function main() {
  for (const dir of dirs) await fs.mkdir(dir, { recursive: true });

  const sitemap = await fetchBody(sitemapUrl);
  await fs.writeFile(path.join(outRoot, 'sitemap.xml'), sitemap.text);

  const locs = [...sitemap.text.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((match) => decodeEntities(match[1].trim()))
    .filter((url) => {
      try {
        const parsed = new URL(url);
        return parsed.hostname === 'hermes-agent.nousresearch.com' && parsed.pathname.startsWith('/docs');
      } catch {
        return false;
      }
    });

  if (!locs.includes(llmsUrl)) locs.push(llmsUrl);

  const urls = [...new Set(locs)].sort();
  const manifest = [];
  const failures = [];
  let next = 0;
  let completed = 0;
  const concurrency = 8;

  async function worker() {
    while (next < urls.length) {
      const url = urls[next++];
      try {
        manifest.push(await downloadPage(url));
      } catch (error) {
        failures.push({
          url,
          error: error instanceof Error ? error.message : String(error),
        });
      }

      completed += 1;
      if (completed % 25 === 0 || completed === urls.length) {
        process.stdout.write('Fetched ' + completed + '/' + urls.length + '\n');
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  manifest.sort((a, b) => a.url.localeCompare(b.url));

  const generatedAt = new Date().toISOString();
  await fs.writeFile(
    path.join(outRoot, 'manifest.json'),
    JSON.stringify(
      {
        generatedAt,
        sitemapUrl,
        pageCount: manifest.length,
        failureCount: failures.length,
        pages: manifest,
        failures,
      },
      null,
      2,
    ),
  );

  const csv = ['url,status,ok,contentType,bytes,title,rawPath,textPath']
    .concat(
      manifest.map((page) =>
        [
          page.url,
          page.status,
          page.ok,
          page.contentType,
          page.bytes,
          page.title,
          page.rawPath,
          page.textPath,
        ]
          .map(csvCell)
          .join(','),
      ),
    )
    .join('\n') + '\n';
  await fs.writeFile(path.join(outRoot, 'manifest.csv'), csv);

  const manifestMd = [
    '# Hermes Agent Docs Mirror',
    '',
    'Generated: ' + generatedAt,
    'Sitemap: ' + sitemapUrl,
    'Pages saved: ' + manifest.length,
    'Failures: ' + failures.length,
    '',
    '## Pages',
    '',
    ...manifest.map(
      (page) =>
        '- [' +
        page.title +
        '](' +
        page.url +
        ') - ' +
        page.status +
        ' - `' +
        (page.textPath || page.rawPath) +
        '`',
    ),
  ].join('\n') + '\n';
  await fs.writeFile(path.join(outRoot, 'manifest.md'), manifestMd);

  const keywords = [
    'deploy',
    'deployment',
    'server',
    'gateway',
    'docker',
    'container',
    'cloud',
    'production',
    'systemd',
    'daemon',
    'service',
    'nginx',
    'reverse proxy',
    'webhook',
    'port',
    'host',
    'remote',
    'ssh',
    'environment',
    '.env',
    'secrets',
    'security',
    'authorization',
  ];

  const serverHits = [];
  for (const page of manifest) {
    if (!page.textPath) continue;
    let content = '';
    try {
      content = await fs.readFile(path.join(outRoot, page.textPath), 'utf8');
    } catch {
      continue;
    }

    const lower = content.toLowerCase();
    const matched = keywords.filter((keyword) => lower.includes(keyword));
    if (!matched.length) continue;

    let score = matched.length;
    if (matched.some((keyword) => ['deploy', 'deployment', 'production', 'gateway', 'docker', 'container', 'server', 'systemd', 'webhook'].includes(keyword))) {
      score += 5;
    }

    const firstIndex = Math.min(...matched.map((keyword) => lower.indexOf(keyword)).filter((index) => index >= 0));
    const start = Math.max(0, firstIndex - 240);
    const end = Math.min(content.length, firstIndex + 520);
    const snippet = content.slice(start, end).replace(/\s+/g, ' ').trim();

    serverHits.push({ ...page, matched, score, snippet });
  }

  serverHits.sort((a, b) => b.score - a.score || a.url.localeCompare(b.url));

  const serverMd = [
    '# Hermes Agent Server And Deployment Docs Index',
    '',
    'Generated: ' + generatedAt,
    'Matched pages: ' + serverHits.length,
    '',
    'This index was generated from the saved docs mirror using deployment/server-related keywords.',
    '',
    ...serverHits.map((page, index) =>
      [
        '## ' + (index + 1) + '. ' + page.title,
        '',
        'URL: ' + page.url,
        'Local text: `' + page.textPath + '`',
        'Matched: ' + page.matched.join(', '),
        '',
        'Snippet: ' + page.snippet,
        '',
      ].join('\n'),
    ),
  ].join('\n') + '\n';
  await fs.writeFile(path.join(outRoot, 'indexes', 'server-deployment-pages.md'), serverMd);

  const topServerDeploymentPages = serverHits
    .slice(0, 30)
    .map((page) => '- ' + page.title + ' | ' + page.url + ' | ' + page.textPath)
    .join('\n');

  console.log(
    JSON.stringify(
      {
        outRoot,
        sitemapUrls: urls.length,
        savedPages: manifest.length,
        failures: failures.length,
        serverDeploymentMatches: serverHits.length,
        topServerDeploymentPages,
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
