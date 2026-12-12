/* =====================================================
   ✏️  SABSE IMPORTANT FILE — yahan se poora content edit karo.
   Text, numbers, links, projects, sab kuch yahin hai.
   ===================================================== */

import stylekart from './assets/projects/stylekart.svg?raw'
import drcare from './assets/projects/drcare.svg?raw'
import travelnest from './assets/projects/travelnest.svg?raw'
import techfix from './assets/projects/techfix.svg?raw'
import edupath from './assets/projects/edupath.svg?raw'
import foodbox from './assets/projects/foodbox.svg?raw'
import gsc from './assets/projects/gsc.svg?raw'

/* ---------- Basic profile ---------- */
export const profile = {
  name: 'Shabnam',
  logoSuffix: '.seo',
  badge: 'Open to work · 3 years experience',
  intro:
    'I help websites climb to page 1 of Google, get more organic traffic and turn visitors into customers, with clean technical SEO, smart keywords and quality links.',
  email: 'your@email.com',
  phone: '+91 00000 00000',
  serpDomain: 'shabnam-seo.com',
  serpTitle: 'Best SEO Executive in India',
  photoText: '[ Your photo here ]', // photo lagani ho to Hero.jsx me <img> use karo
  footer: '© 2026 Shabnam · SEO Executive',
}

/* ---------- Typing animation roles ---------- */
export const roles = [
  'Keyword Strategist',
  'On-Page Expert',
  'Link Builder',
  'Technical SEO Specialist',
  'Traffic Growth Hacker',
]

/* ---------- Navbar links ---------- */
export const navLinks = [
  { label: 'Results', href: '#results' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#exp' },
  { label: 'Projects', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

/* ---------- Scrolling strip ---------- */
export const marquee = [
  'KEYWORD RESEARCH',
  'ON-PAGE SEO',
  'LINK BUILDING',
  'TECHNICAL AUDIT',
  'LOCAL SEO',
  'CONTENT STRATEGY',
]

/* ---------- Numbers section ---------- */
export const stats = [
  { to: 3, suffix: '+', label: 'Years of SEO experience' },
  { to: 40, suffix: '+', label: 'Websites optimised' },
  { to: 150, suffix: '%', label: 'Peak organic traffic growth' },
  { to: 500, suffix: '+', label: 'Keywords on page 1' },
]
export const statsSubtitle = 'Sample figures. Replace with your real results.'

/* ---------- Skills (percent) ---------- */
export const skills = [
  { name: 'On-Page SEO', level: 90 },
  { name: 'Keyword Research', level: 88 },
  { name: 'Off-Page & Link Building', level: 85 },
  { name: 'Technical SEO', level: 80 },
  { name: 'Local SEO & GMB', level: 82 },
  { name: 'Content Optimisation', level: 86 },
]

export const tools = [
  'Google Analytics 4', 'Search Console', 'SEMrush', 'Ahrefs', 'Screaming Frog', 'Ubersuggest',
  'Moz', 'PageSpeed Insights', 'Yoast / RankMath', 'Tag Manager', 'Canva', 'ChatGPT',
]

/* ---------- Services ---------- */
export const services = [
  { icon: '🔍', title: 'Keyword Research', text: 'High-intent keywords, competitor gaps and topic clusters.' },
  { icon: '📝', title: 'On-Page SEO', text: 'Titles, meta, headings, internal links, schema and content.' },
  { icon: '🔗', title: 'Off-Page SEO', text: 'Guest posts, outreach and quality backlink building.' },
  { icon: '⚙️', title: 'Technical SEO', text: 'Audits, crawl errors, Core Web Vitals, sitemap and indexing.' },
  { icon: '📍', title: 'Local SEO', text: 'Google Business Profile, citations and map-pack rankings.' },
  { icon: '📊', title: 'Reporting', text: 'Monthly rank, traffic and lead reports with clear next steps.' },
]

/* ---------- Process steps ---------- */
export const steps = [
  { title: 'Audit', text: 'Find issues and opportunities.' },
  { title: 'Research', text: 'Keywords and competitors.' },
  { title: 'Optimise', text: 'On-page and technical fixes.' },
  { title: 'Build', text: 'Content and quality links.' },
  { title: 'Track', text: 'Measure, report, repeat.' },
]

/* ---------- Journey / Experience ---------- */
export const journey = [
  {
    icon: '🌱', year: '2023', period: '2023 – 2024', title: 'SEO Trainee / Intern',
    text: 'Company name here. Learned SEO fundamentals, tools and reporting hands-on.',
    chips: ['Keyword basics', 'Search Console', 'On-page'],
  },
  {
    icon: '🚀', year: '2024', period: '2024 – 2025', title: 'Junior SEO Executive',
    text: 'Company name here. Ran link building, keyword research and content optimisation.',
    chips: ['Link building', 'Content SEO', 'Audits'],
  },
  {
    icon: '👑', year: '2025', period: '2025 – Present', title: 'SEO Executive',
    text: 'Company name here. Lead on-page and technical SEO, audits and monthly reporting.',
    chips: ['Technical SEO', 'Strategy', 'Reporting'],
  },
  {
    icon: '✨', year: '→', period: 'Next', title: 'Your Company', next: true,
    text: 'Looking for a team where I can grow rankings and revenue together.',
    chips: ['Let’s talk', 'Open to work'],
  },
]

/* ---------- Projects ----------
   Apni asli screenshot lagani ho to:
   1. image file ko  public/projects/  folder me daalo (e.g. public/projects/stylekart.png)
   2. neeche us project me  image: '/projects/stylekart.png'  likh do
   (image diya to demo SVG ki jagah image dikhegi)                         */
export const projects = [
  { tag: 'On-Page · Keywords', title: 'StyleKart – Fashion E-commerce', big: '+120%', label: 'organic traffic in 6 months', extra: '✔ 85 keywords in Top 10', svg: stylekart },
  { tag: 'Local SEO · GBP', title: 'Dr. Care Clinic – Local SEO', big: 'Top 3', label: 'Google map pack', extra: '✔ +200% phone calls', svg: drcare },
  { tag: 'Content · Clusters', title: 'TravelNest – Travel Blog', big: '200+', label: 'page-1 keywords', extra: '✔ +90% blog traffic', svg: travelnest },
  { tag: 'Technical SEO', title: 'TechFix – Service Website', big: '92', label: 'Core Web Vitals score (from 45)', extra: '✔ 100% crawl errors fixed', svg: techfix },
  { tag: 'Link Building', title: 'EduPath – Education Portal', big: '60+', label: 'quality backlinks', extra: '✔ DA 18 → 34', svg: edupath },
  { tag: 'Local · Social', title: 'FoodBox – Restaurant', big: '3×', label: 'online orders', extra: '✔ 4.8★ average rating', svg: foodbox },
]
export const projectsSubtitle = 'Demo projects with preview images. Swap them with your real screenshots and results anytime.'
export const searchConsole = { svg: gsc } // Search Console wala wide graph

/* ---------- Social links (href me apne links daalo) ---------- */
export const socials = [
  { short: 'in', title: 'LinkedIn', href: '#' },
  { short: 'ig', title: 'Instagram', href: '#' },
  { short: 'fb', title: 'Facebook', href: '#' },
  { short: 'X', title: 'X / Twitter', href: '#' },
  { short: 'yt', title: 'YouTube', href: '#' },
  { short: 'wa', title: 'WhatsApp', href: '#' },
]

/* ---------- Contact form dropdown ---------- */
export const formServices = [
  'SEO Executive job',
  'On-Page SEO',
  'Off-Page / Link Building',
  'Technical SEO Audit',
  'Local SEO',
  'Other',
]
