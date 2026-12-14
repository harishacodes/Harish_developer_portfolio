import seoConfig from '../seo.config.js';

export function buildRobotsTxt(siteUrl = seoConfig.siteUrl) {
  return [
    '# robots.txt for Harish A Portfolio',
    '# Update VITE_SITE_URL in Vercel or seo.config.js after deployment',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildSitemapXml(siteUrl = seoConfig.siteUrl) {
  const lastmod = new Date().toISOString().split('T')[0];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${siteUrl}/</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    '    <changefreq>monthly</changefreq>',
    '    <priority>1.0</priority>',
    '  </url>',
    '</urlset>',
    '',
  ].join('\n');
}

export function buildJsonLd(config = seoConfig) {
  const { siteUrl, siteName, description, ogImage, person } = config;
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const profilePageId = `${siteUrl}/#profilepage`;
  const breadcrumbId = `${siteUrl}/#breadcrumb`;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${siteUrl}/`,
        name: siteName,
        alternateName: ['Harish A Portfolio', 'Harish A — Full Stack Developer Portfolio'],
        description,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: `${siteUrl}/`,
        name: config.title,
        description,
        dateModified: new Date().toISOString().split('T')[0],
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        breadcrumb: { '@id': breadcrumbId },
        significantLink: [person.github, person.linkedin, `${siteUrl}${config.resumePath}`],
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${siteUrl}/`,
          },
        ],
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: person.name,
        givenName: 'Harish',
        familyName: 'A',
        alternateName: person.alternateName,
        jobTitle: person.jobTitle,
        description,
        mainEntityOfPage: { '@id': profilePageId },
        url: `${siteUrl}/`,
        image: ogImage,
        email: `mailto:${person.email}`,
        telephone: person.telephone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: person.location.locality,
          addressRegion: person.location.region,
          addressCountry: person.location.country,
        },
        alumniOf: person.education.map((edu) => ({
          '@type': 'EducationalOrganization',
          name: edu.name,
        })),
        knowsAbout: person.knowsAbout,
        sameAs: [person.github, person.linkedin],
      },
      {
        '@type': 'ItemList',
        name: 'Featured Web Development Projects',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            item: {
              '@type': 'SoftwareApplication',
              name: 'Food Billing Application (Street Light)',
              description:
                'Web-based billing application for managing food orders, generating bills, and tracking daily and monthly sales.',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              url: 'https://streetlightbillapp.netlify.app/',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
              author: { '@id': personId },
            },
          },
          {
            '@type': 'ListItem',
            position: 2,
            item: {
              '@type': 'SoftwareApplication',
              name: 'AI Chatbot — Gemini Powered',
              description:
                'Full-stack AI chatbot with HTML/Tailwind CSS frontend and Python Flask backend using the Gemini API.',
              applicationCategory: 'DeveloperApplication',
              operatingSystem: 'Web',
              url: 'https://github.com/harishacodes/Ai-Chatbot',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
              author: { '@id': personId },
            },
          },
          {
            '@type': 'ListItem',
            position: 3,
            item: {
              '@type': 'SoftwareApplication',
              name: 'Personal Portfolio Website',
              description:
                'Responsive full-stack developer portfolio built with React.js, Tailwind CSS, and static SEO prerendering.',
              applicationCategory: 'WebApplication',
              operatingSystem: 'Web',
              url: `${siteUrl}/`,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
              author: { '@id': personId },
            },
          },
        ],
      },
    ],
  };

  return JSON.stringify(graph, null, 2);
}

export function buildHeadMetaTags(config = seoConfig) {
  const {
    siteUrl,
    siteName,
    title,
    description,
    keywords,
    author,
    locale,
    themeColor,
    ogImage,
    ogImageWidth,
    ogImageHeight,
    ogImageAlt,
    googleSiteVerification,
    ga4MeasurementId,
  } = config;

  const lines = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    `<meta name="author" content="${escapeAttr(author)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<meta name="theme-color" content="${escapeAttr(themeColor)}" />`,
    `<link rel="canonical" href="${escapeAttr(siteUrl)}/" />`,
    `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`,
    `<link rel="manifest" href="/site.webmanifest" />`,
    '',
    '<!-- Open Graph / Social Sharing -->',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeAttr(siteName)}" />`,
    `<meta property="og:locale" content="${escapeAttr(locale)}" />`,
    `<meta property="og:url" content="${escapeAttr(siteUrl)}/" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="${ogImageWidth}" />`,
    `<meta property="og:image:height" content="${ogImageHeight}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(ogImageAlt)}" />`,
    `<meta property="profile:first_name" content="Harish" />`,
    `<meta property="profile:last_name" content="A" />`,
    `<meta property="profile:username" content="harishacodes" />`,
    '',
    '<!-- Twitter Card -->',
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(ogImageAlt)}" />`,
  ];

  if (googleSiteVerification && googleSiteVerification !== 'YOUR_GSC_VERIFICATION_CODE') {
    lines.push(
      '',
      '<!-- Google Search Console Verification -->',
      `<meta name="google-site-verification" content="${escapeAttr(googleSiteVerification)}" />`
    );
  } else {
    lines.push(
      '',
      '<!-- Google Search Console: Replace YOUR_GSC_VERIFICATION_CODE via VITE_GSC_VERIFICATION in Vercel env or seo.config.js -->'
    );
  }

  if (ga4MeasurementId && ga4MeasurementId !== 'YOUR_GA4_MEASUREMENT_ID') {
    const safeId = escapeAttr(ga4MeasurementId);
    lines.push(
      '',
      '<!-- Google Analytics 4 -->',
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${safeId}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${safeId}');</script>`
    );
  } else {
    lines.push(
      '<!-- Google Analytics 4: Replace YOUR_GA4_MEASUREMENT_ID via VITE_GA4_MEASUREMENT_ID in Vercel env or seo.config.js -->'
    );
  }

  lines.push(
    '',
    '<!-- JSON-LD Structured Data (WebSite, ProfilePage, BreadcrumbList, Person, SoftwareApplication) -->',
    `<script id="seo-jsonld" type="application/ld+json">\n${buildJsonLd(config)}\n</script>`
  );

  return lines.join('\n    ');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}
