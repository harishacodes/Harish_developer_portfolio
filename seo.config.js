/**
 * Central SEO & Deployment Configuration
 * ---------------------------------------------------------
 * Single source of truth for canonical URLs, Open Graph tags,
 * Twitter Cards, JSON-LD structured data, robots.txt, and sitemap.xml.
 *
 * AFTER DEPLOYING TO VERCEL:
 * Option 1 (Recommended): Set VITE_SITE_URL in Vercel -> Project Settings -> Environment Variables
 *                         (e.g. https://harish-portfolio.vercel.app or your custom domain) and redeploy.
 * Option 2: Replace the fallback URL below with your live production domain and run `npm run build`.
 */

const vercelHost =
  typeof process !== 'undefined'
    ? process.env?.VERCEL_PROJECT_PRODUCTION_URL || process.env?.VERCEL_URL
    : '';

const rawSiteUrl =
  (typeof process !== 'undefined' && process.env?.VITE_SITE_URL) ||
  (vercelHost ? `https://${vercelHost}` : 'https://YOUR_PRODUCTION_DOMAIN');

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

export const seoConfig = {
  siteUrl: SITE_URL,
  isPlaceholderDomain: SITE_URL.includes('YOUR_PRODUCTION_DOMAIN'),
  siteName: 'Harish A — Full Stack Developer Portfolio',
  title: 'Harish A — Full Stack Developer | React.js & Python',
  description:
    'Portfolio of Harish A, MCA student and Full Stack Software Developer building React.js, JavaScript, Python, Flask, Node.js, and AI web applications.',
  keywords:
    'Harish A, Full Stack Developer, React.js Developer, Frontend Developer, Web Developer Portfolio, JavaScript Developer, Python Developer, Flask, Node.js, MCA Student Developer, AI Projects',
  author: 'Harish A',
  locale: 'en_IN',
  themeColor: '#060608',
  ogImage: `${SITE_URL}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Harish A — Full Stack Software Developer Portfolio preview card',
  resumePath: '/Harish_Resume.pdf',
  person: {
    name: 'Harish A',
    alternateName: ['Harish', 'harish', 'Harish A Developer', 'Harishcodes', 'harishacodes'],
    jobTitle: 'Full Stack Software Developer',
    email: 'harishcodes07@gmail.com',
    telephone: '+91-6380240413',
    location: {
      locality: 'Tiruvannamalai',
      region: 'Tamil Nadu',
      country: 'IN',
      countryName: 'India',
    },
    github: 'https://github.com/harishacodes',
    linkedin: 'https://www.linkedin.com/in/harish-a-496753305/',
    education: [
      {
        name: 'Hindusthan College of Arts and Science',
        degree: 'Master of Computer Applications (MCA)',
        period: '2026 - 2028',
      },
      {
        name: 'Shanmuga Industries Arts & Science College',
        degree: 'Bachelor of Computer Applications (BCA)',
        period: '2023 - 2026',
      },
    ],
    knowsAbout: [
      'Full Stack Web Development',
      'React.js',
      'JavaScript',
      'Python',
      'Flask',
      'Node.js',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'REST API',
      'MySQL',
      'MongoDB',
      'Gemini AI API',
      'Git',
      'Figma',
    ],
  },
  // Optional: Configure via Vercel environment variables after domain verification
  googleSiteVerification:
    (typeof process !== 'undefined' && process.env?.VITE_GSC_VERIFICATION) || '',
  ga4MeasurementId:
    (typeof process !== 'undefined' && process.env?.VITE_GA4_MEASUREMENT_ID) || '',
};

export default seoConfig;
