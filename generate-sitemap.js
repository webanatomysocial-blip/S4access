import { SitemapStream, streamToPromise } from 'sitemap';
import { Readable } from 'stream';
import { writeFileSync, readFileSync, existsSync } from 'fs';

// Static routes from main.jsx
const staticRoutes = [
  { url: '/', changefreq: 'daily', priority: 1.0 },
  { url: '/about', changefreq: 'monthly', priority: 0.8 },
  { url: '/contact', changefreq: 'monthly', priority: 0.8 },
  { url: '/customer-success', changefreq: 'monthly', priority: 0.8 },
  { url: '/insights', changefreq: 'weekly', priority: 0.9 },
  { url: '/services', changefreq: 'monthly', priority: 0.8 },
  { url: '/careers', changefreq: 'monthly', priority: 0.7 },
  { url: '/careers/senior-consultant-sap-btp-security-grc', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/sap-access-management-review', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/sod-strategy-approach', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/sap-access-management-automation', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/sap-s4-access-implementation', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/sod-role-redesign', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/reorganisation-ma-projects', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/outsourced-access-management', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/authorisation-concept-owner', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/security-architect', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/access-risk-sod-management', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/ff-log-review-automation', changefreq: 'monthly', priority: 0.7 },
  { url: '/services/sap-license-optimisation', changefreq: 'monthly', priority: 0.7 },
  { url: '/customer-success/sap-ucon-implementation', changefreq: 'monthly', priority: 0.7 },
];

// Generate sitemap
(async () => {
  // Parse dynamic blog routes from blogMetadata (reading the file directly to avoid import issues with .jpg files in Node.js)
  const dynamicBlogRoutes = [];
  try {
    const metadataContent = readFileSync('./src/blogs/metadata.js', 'utf8');
    // Remove single line comments to avoid processing commented-out blogs
    const cleanContent = metadataContent
      .split('\n')
      .filter(line => !line.trim().startsWith('//'))
      .join('\n');

    const blogBlockRegex = /\{[\s\S]*?slug:\s*["']([^"']+)["'][\s\S]*?date:\s*["']([^"']+)["'][\s\S]*?\}/g;
    let match;
    while ((match = blogBlockRegex.exec(cleanContent)) !== null) {
      const slug = match[1];
      const date = match[2];
      dynamicBlogRoutes.push({
        url: `/blogs/${slug}`,
        changefreq: 'weekly',
        priority: 0.9,
        lastmod: date,
      });
    }
  } catch (err) {
    console.error('Error parsing blogs metadata for sitemap:', err);
  }

  // Parse dynamic customer-success routes from customerSuccessMetadata
  const dynamicCustomerSuccessRoutes = [];
  try {
    const metadataContent = readFileSync('./src/coustomer-pages/metadata.js', 'utf8');
    const cleanContent = metadataContent
      .split('\n')
      .filter(line => !line.trim().startsWith('//'))
      .join('\n');

    const caseBlockRegex = /\{[\s\S]*?link:\s*["']([^"']+)["'][\s\S]*?\}/g;
    let caseMatch;
    while ((caseMatch = caseBlockRegex.exec(cleanContent)) !== null) {
      const link = caseMatch[1];
      dynamicCustomerSuccessRoutes.push({
        url: link,
        changefreq: 'monthly',
        priority: 0.7,
      });
    }
  } catch (err) {
    console.error('Error parsing customer-success metadata for sitemap:', err);
  }

  const allRoutes = [...staticRoutes, ...dynamicBlogRoutes, ...dynamicCustomerSuccessRoutes];

  try {
    const stream = new SitemapStream({ hostname: 'https://s4access.com' });
    const sitemapXml = await streamToPromise(Readable.from(allRoutes).pipe(stream)).then(data => data.toString());

    writeFileSync('public/sitemap.xml', sitemapXml);
    if (existsSync('out')) {
      writeFileSync('out/sitemap.xml', sitemapXml);
    }
    console.log('Sitemap generated successfully at public/sitemap.xml and out/sitemap.xml');
  } catch (err) {
    console.error('Error building sitemap:', err);
  }
})();