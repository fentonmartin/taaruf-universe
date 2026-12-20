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
      locales: { root: { label: 'Indonesia', lang: 'id' } },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/fentonmartin/taaruf-universe' }],
      editLink: { baseUrl: 'https://github.com/fentonmartin/taaruf-universe/edit/master/docs/' },
      customCss: ['./src/styles/custom.css'],
      head: [
        { tag: 'meta', attrs: { name: 'theme-color', content: '#0b0d10' } },
        { tag: 'meta', attrs: { name: 'color-scheme', content: 'dark light' } },
      ],
      sidebar: [
        { label: 'Mulai', items: ['index', 'tentang/prinsip', 'tentang/glosarium', 'tentang/versi'] },
        { label: 'Arsitektur', items: ['arsitektur/ekosistem', 'arsitektur/framework', 'arsitektur/kredledger', 'arsitektur/taaruf-ai', 'arsitektur/matchmaking-beradab', 'arsitektur/pendamping', 'arsitektur/data-dan-privasi'] },
        { label: 'Tata kelola', items: ['tata-kelola/koreksi-terbuka', 'tata-kelola/yayasan-dan-kemitraan'] },
        { label: 'Dalil dan keputusan', items: ['dalil/metodologi', 'dalil/register', 'dalil/quran', 'dalil/hadis', 'dalil/hukum', 'keputusan/daftar'] },
        { label: 'Rencana', items: ['rencana/peta-jalan', 'rencana/risiko', 'rencana/pertanyaan-terbuka'] },
      ],
      lastUpdated: false,
      pagination: true,
    }),
  ],
});
