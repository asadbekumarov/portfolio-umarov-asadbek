export default defineEventHandler((event) => {
  const config = useRuntimeConfig();
  const baseUrl = (
    config.public.siteUrl || 'https://portfolio-umarov-asadbek.vercel.app'
  ).replace(/\/+$/, '');

  const routes = [
    { path: '/uz', priority: '1.0', changefreq: 'weekly' },
    { path: '/en', priority: '1.0', changefreq: 'weekly' },
    { path: '/uz/projects/darrov', priority: '0.8', changefreq: 'monthly' },
    { path: '/en/projects/darrov', priority: '0.8', changefreq: 'monthly' },
  ];

  const lastmod = new Date().toISOString().split('T')[0];

  const urlsXml = routes
    .map(
      (route) => `  <url>
    <loc>${baseUrl}${route.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8');
  return xml;
});
