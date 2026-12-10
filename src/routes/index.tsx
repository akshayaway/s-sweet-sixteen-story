import { createFileRoute } from '@tanstack/react-router';
import { Experience } from '@/story/Experience';
export const Route = createFileRoute('/')({
  ssr: false,
  head: () => ({ meta: [
    { title: 'Silver Srivani — A Cinematic Story' },
    { name: 'description', content: 'An immersive scroll-driven story created for Silver Srivani.' },
    { property: 'og:title', content: 'Silver Srivani — A Cinematic Story' },
    { property: 'og:description', content: 'Step into an immersive, personal 3D story.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Experience,
});
