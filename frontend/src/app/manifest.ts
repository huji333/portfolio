import type { MetadataRoute } from 'next';
import { SITE } from '@/utils/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.nameJa} | ${SITE.name}`,
    short_name: SITE.name,
    description: SITE.description,
    start_url: '/',
    display: 'browser',
    // globals.css の --color-base と揃える（アイコン PNG の背景も同じ色）
    background_color: '#FBF8F2',
    theme_color: '#FBF8F2',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
