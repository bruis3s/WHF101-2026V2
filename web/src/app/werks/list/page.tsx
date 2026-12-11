import type { Metadata } from 'next';
import { getWerksList } from '@/lib/data';
import { WerksListClient } from '@/components/werks/WerksListClient';
import { ViewSwitcher } from '@/components/shell/ViewSwitcher';

export const metadata: Metadata = {
  title: 'Werks — List',
  description:
    'Complete index and chronological directory of HAF WERKS architecture, interior, and object projects.',
  alternates: {
    canonical: '/werks/list',
  },
  openGraph: {
    title: 'Werks — List — HAF WERKS',
    description:
      'Complete index and chronological directory of HAF WERKS architecture, interior, and object projects.',
    url: 'https://hafwerks.com/werks/list',
  },
};

export default function WerksListPage() {
  const items = getWerksList();

  return (
    <main className="listPage" data-page="werks-list">
      <h1 className="visuallyHidden">Werks List — HAF WERKS</h1>
      <WerksListClient items={items} />
      <ViewSwitcher activeView="list" />
    </main>
  );
}

