import { SITE } from '@/lib/constants';
import { getAllResearch } from '@/lib/content';

export const dynamic = 'force-static';

export async function GET() {
  const articles = getAllResearch();
  const baseUrl = 'https://injectai.dev';

  const items = articles
    .map(
      (article) => `
    <entry>
      <title>${escapeXml(article.title)}</title>
      <link href="${baseUrl}/research/${article.slug}"/>
      <id>${baseUrl}/research/${article.slug}</id>
      <published>${new Date(article.date).toISOString()}</published>
      <updated>${new Date(article.date).toISOString()}</updated>
      <summary type="html">${escapeXml(article.description)}</summary>
      <category term="${escapeXml(article.category)}"/>
      ${article.tags.map((tag) => `<category term="${escapeXml(tag)}"/>`).join('\n      ')}
    </entry>`
    )
    .join('');

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(SITE.name)}</title>
  <subtitle>${escapeXml(SITE.description)}</subtitle>
  <link href="${baseUrl}/feed.xml" rel="self"/>
  <link href="${baseUrl}"/>
  <id>${baseUrl}/</id>
  <updated>${new Date().toISOString()}</updated>
  <author>
    <name>${escapeXml(SITE.author)}</name>
  </author>
  ${items}
</feed>`;

  return new Response(feed, {
    headers: {
      'Content-Type': 'application/atom+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
