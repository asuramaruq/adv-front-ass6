import { Suspense } from 'react';
import { ProjectProvider } from '@/context/ProjectContext';
import MainApp from '@/components/MainApp';
import Loading from './loading';

/**
 * Home Page - Server-rendered with client-side interactivity
 * 
 * SSR Benefits:
 * - Faster initial page load (no JS needed for first paint)
 * - Better SEO (content is in HTML)
 * - Improved Core Web Vitals (LCP, FID)
 */
export default function Home() {
  return (
    <main className="app">
      <Suspense fallback={<Loading />}>
        <ProjectProvider>
          <MainApp />
        </ProjectProvider>
      </Suspense>
    </main>
  );
}
