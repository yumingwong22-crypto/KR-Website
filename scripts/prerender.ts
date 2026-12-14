import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { client, ALL_POSTS_QUERY, SanityPost } from '../src/lib/sanity';
import { products } from '../src/data/products';
import { industries } from '../src/data/industries';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const distSsrDir = path.resolve(rootDir, 'dist-ssr');
const templatePath = path.resolve(distDir, 'index.html');
const serverEntryPath = path.resolve(distSsrDir, 'entry-server.js');

interface RouteConfig {
  path: string;
  title: string;
  description: string;
  image?: string;
}

async function runPrerender() {
  console.log('🚀 [SSG Pre-render] Starting Static Site Generation...');

  if (!fs.existsSync(templatePath)) {
    throw new Error(`dist/index.html not found at ${templatePath}. Please run "vite build" first.`);
  }

  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`SSR bundle not found at ${serverEntryPath}. Please run "vite build --ssr src/entry-server.tsx --outDir dist-ssr" first.`);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');

  // Load the compiled SSR entry
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  // 1. Query Sanity for all published blog posts
  console.log('📡 [Sanity] Fetching all published articles from project "xwrcowon"...');
  let sanityPosts: SanityPost[] = [];
  try {
    sanityPosts = await client.fetch(ALL_POSTS_QUERY);
    console.log(`✅ [Sanity] Successfully fetched ${sanityPosts.length} posts.`);
  } catch (err) {
    console.warn('⚠️ [Sanity] Could not fetch posts during pre-render. Falling back to empty array.', err);
  }

  // 2. Build full route list
  const routes: RouteConfig[] = [
    {
      path: '/',
      title: 'Business & General Insurance Agent in Malaysia | Karwai Risk Consultancy PLT',
      description: 'Fire, liability, marine cargo, employee benefits and fleet insurance for Malaysian SMEs, factories and F&B businesses, plus car, travel and home insurance. Compare 5 insurers. Penang-based since 1997.',
    },
    {
      path: '/privacy-policy',
      title: 'Privacy Policy | Karwai Risk Consultancy PLT',
      description: 'Our privacy policy and data governance practices in accordance with the Malaysian Personal Data Protection Act (PDPA).',
    },
    {
      path: '/life-insurance',
      title: 'Life Insurance & Takaful in Malaysia (HLA, HLMT) | Karwai Risk Consultancy PLT',
      description: 'Life protection, medical card, critical illness and takaful plans for families, plus keyman and succession planning for business owners. Authorised agent of HLA and HLMT, Penang, since 1997.',
    },
    {
      path: '/knowledge',
      title: 'Knowledge Hub & Claims Advisory | Karwai Risk Consultancy PLT',
      description: 'Explore real-world claim scenarios, documentation checklists, and industry risk advisories.',
    },
    {
      path: '/insights',
      title: 'Expert Insurance Insights | Karwai Risk Consultancy PLT',
      description: 'In-depth market insights and risk management strategies for Malaysian businesses.',
    },
    {
      path: '/guides',
      title: 'Insurance Guides & Claims Process | Karwai Risk Consultancy PLT',
      description: 'Step-by-step guides on claims notification and document preparation for commercial policies.',
    },
    {
      path: '/claims',
      title: 'Claims Process & Advocacy | Karwai Risk Consultancy PLT',
      description: 'We act as your dedicated claim advocate to ensure fair, prompt, and maximum settlements.',
    },
    {
      path: '/blog',
      title: 'Insurance Articles & Market Updates | Karwai Risk Consultancy PLT',
      description: 'Browse our latest articles on fire safety, commercial liability, Marine cargo, and employee health benefits in Malaysia.',
    },
  ];

  // Add all products
  for (const prod of products) {
    routes.push({
      path: `/product/${prod.slug}`,
      title: `${/insurance/i.test(prod.title) ? prod.title : `${prod.title} Insurance`} Malaysia | Karwai Risk Consultancy PLT`,
      description: prod.desc || prod.explanation?.slice(0, 155) || 'Comprehensive commercial insurance policy tailored for Malaysian enterprises.',
    });
  }

  // Add all industries
  for (const ind of industries) {
    routes.push({
      path: `/industry/${ind.slug}`,
      title: `${ind.title} Insurance Malaysia | Karwai Risk Consultancy PLT`,
      description: ind.desc || ind.riskProfile?.slice(0, 155) || 'Specialized coverage structured for Malaysian industrial and commercial sectors.',
    });
  }

  // Add all Sanity blog posts
  for (const post of sanityPosts) {
    if (post.slug?.current) {
      routes.push({
        path: `/blog/${post.slug.current}`,
        title: `${post.title} | Karwai Risk Consultancy PLT`,
        description: post.excerpt || post.title,
        image: post.mainImage?.url,
      });
    }
  }

  console.log(`📦 [SSG Pre-render] Pre-rendering ${routes.length} total pages to static HTML...`);

  // 3. Render each route
  let generatedCount = 0;
  for (const route of routes) {
    try {
      const { html: appHtml } = render({
        url: route.path,
        initialPosts: sanityPosts,
      });

      // Prepare target directory & file path
      let outFilePath: string;
      if (route.path === '/') {
        outFilePath = path.resolve(distDir, 'index.html');
      } else {
        const cleanPath = route.path.replace(/^\//, '');
        const targetDir = path.resolve(distDir, cleanPath);
        if (!fs.existsSync(targetDir)) {
          fs.mkdirSync(targetDir, { recursive: true });
        }
        outFilePath = path.resolve(targetDir, 'index.html');
      }

      // Inject title, description, and OpenGraph tags into HTML template
      let pageHtml = templateHtml;

      // Replace <title>
      pageHtml = pageHtml.replace(
        /<title>[\s\S]*?<\/title>/i,
        `<title>${escapeHtml(route.title)}</title>`
      );

      // Replace meta description
      if (pageHtml.includes('<meta name="description"')) {
        pageHtml = pageHtml.replace(
          /<meta name="description" content="[^"]*"/i,
          `<meta name="description" content="${escapeHtml(route.description)}"`
        );
      }

      // Replace og:title
      pageHtml = pageHtml.replace(
        /<meta property="og:title" content="[^"]*"/i,
        `<meta property="og:title" content="${escapeHtml(route.title)}"`
      );

      // Replace og:description
      pageHtml = pageHtml.replace(
        /<meta property="og:description" content="[^"]*"/i,
        `<meta property="og:description" content="${escapeHtml(route.description)}"`
      );

      // Replace og:image if custom image provided
      if (route.image) {
        pageHtml = pageHtml.replace(
          /<meta property="og:image" content="[^"]*"/i,
          `<meta property="og:image" content="${escapeHtml(route.image)}"`
        );
      }

      // Inject canonical URL
      const canonicalUrl = `https://karwairisks.com.my${route.path === '/' ? '' : route.path}`;
      if (!pageHtml.includes('<link rel="canonical"')) {
        pageHtml = pageHtml.replace(
          '</head>',
          `  <link rel="canonical" href="${canonicalUrl}" />\n  </head>`
        );
      }

      // Inject initial Sanity data script for instant hydration without loading spinners
      const initialDataScript = `<script id="__INITIAL_SANITY_DATA__">window.__INITIAL_SANITY_DATA__ = ${JSON.stringify(
        sanityPosts
      )};</script>`;

      // Inject rendered app HTML into root
      pageHtml = pageHtml.replace(
        '<div id="root"></div>',
        `<div id="root">${appHtml}</div>\n    ${initialDataScript}`
      );

      fs.writeFileSync(outFilePath, pageHtml, 'utf-8');
      generatedCount++;
    } catch (err) {
      console.error(`❌ [SSG Pre-render] Failed to pre-render route "${route.path}":`, err);
    }
  }

  // 4. Clean up dist-ssr directory
  try {
    if (fs.existsSync(distSsrDir)) {
      fs.rmSync(distSsrDir, { recursive: true, force: true });
    }
  } catch (e) {
    // ignore
  }

  // 5. Generate comprehensive sitemap.xml
  const currentDate = new Date().toISOString().split('T')[0];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => {
    let priority = '0.7';
    if (r.path === '/') priority = '1.0';
    else if (r.path.startsWith('/product/') || r.path.startsWith('/blog/')) priority = '0.9';
    else if (r.path.startsWith('/industry/')) priority = '0.8';

    return `  <url>
    <loc>https://karwairisks.com.my${r.path === '/' ? '' : r.path}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log('🗺️ [Sitemap] Generated updated sitemap.xml with all routes.');

  console.log(`🎉 [SSG Pre-render Complete] Generated ${generatedCount} static HTML files in dist/!`);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

runPrerender().catch((err) => {
  console.error('Fatal SSG Pre-render error:', err);
  process.exit(1);
});
