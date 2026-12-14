import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Archive',
  description: 'HAFWERKS — Archive.',
  alternates: {
    canonical: '/archive',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function ArchivePage() {
  return (
    <main className="archivePage" data-page="archive">
      <h1 className="visuallyHidden">Archive — HAFWERKS</h1>
      <div className="archiveCenterContainer">
        <span className="archiveComingSoonBadge">Coming Soon</span>
      </div>
    </main>
  );
}
