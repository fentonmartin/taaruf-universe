import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Served as a GitHub project page. The owner's user page uses the custom domain fen.my.id,
// so project pages are published under that host: https://fen.my.id/taaruf-universe/
export default defineConfig({
  site: 'https://fen.my.id',
  base: '/taaruf-universe',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Taaruf Universe',
      description: 'Spesifikasi, register dalil, dan rencana ekosistem pra-nikah yang berpegang pada syariat dan adab Islam.',
      defaultLocale: 'root',
      locales: { root: { label: 'Indonesia', lang: 'id' }, en: { label: 'English', lang: 'en' } },
      favicon: '/favicon.ico',
      logo: { light: './src/assets/logo-light.png', dark: './src/assets/logo-dark.png', alt: 'Taaruf Universe' },
      components: { ThemeSelect: './src/components/ThemeSelect.astro', LanguageSelect: './src/components/LanguageSelect.astro' },
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/fentonmartin/taaruf-universe' }],
      editLink: { baseUrl: 'https://github.com/fentonmartin/taaruf-universe/edit/master/docs/' },
      customCss: ['./src/styles/custom.css'],
      head: [
        { tag: 'script', content: "try{['left','right'].forEach(function(s){if(localStorage.getItem('taaruf-hide-'+s)==='1')document.documentElement.setAttribute('data-hide-'+s,'')})}catch(e){}" },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/taaruf-universe/favicon-32.png' } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/taaruf-universe/favicon-192.png' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/taaruf-universe/apple-touch-icon.png' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://fen.my.id/taaruf-universe/og.png' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://fen.my.id/taaruf-universe/og.png' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#0b0d10' } },
        { tag: 'meta', attrs: { name: 'color-scheme', content: 'dark light' } },
      ],
      sidebar: [
        { label: 'Mulai', translations: { en: 'Start' }, items: ['index', 'tentang/prinsip', 'tentang/glosarium', 'tentang/versi'] },
        { label: 'Arsitektur', translations: { en: 'Architecture' }, items: ['arsitektur/ekosistem', 'arsitektur/framework', 'arsitektur/kredledger', 'arsitektur/taaruf-ai', 'arsitektur/matchmaking-beradab', 'arsitektur/pendamping', 'arsitektur/data-dan-privasi'] },
        { label: 'Tata kelola', translations: { en: 'Governance' }, items: ['tata-kelola/koreksi-terbuka', 'tata-kelola/yayasan-dan-kemitraan'] },
        { label: 'Dalil dan keputusan', translations: { en: 'Evidence and decisions' }, items: ['dalil/metodologi', 'dalil/register', 'dalil/quran', 'dalil/hadis', 'dalil/hukum', 'keputusan/daftar'] },
        { label: 'Rencana', translations: { en: 'Plan' }, items: ['rencana/peta-jalan', 'rencana/risiko', 'rencana/pertanyaan-terbuka'] },
      ],
      lastUpdated: false,
      pagination: true,
    }),
  ],
});
