import { getCaseStudy, getCaseStudySlugs, getInformation, getWerksList } from '@/lib/data';

export const dynamic = 'force-static';

const BASE_URL = 'https://hafwerks.com';

export function GET() {
  const info = getInformation();
  const werksList = getWerksList();
  const listBySlug = new Map(werksList.map((item) => [item.slug, item]));

  const canonicalSlugs = Array.from(
    new Set(
      getCaseStudySlugs()
        .map((slug) => getCaseStudy(slug)?.slug)
        .filter((slug): slug is string => Boolean(slug))
    )
  );

  const projectLines = canonicalSlugs.map((slug) => {
    const study = getCaseStudy(slug);
    const listItem = listBySlug.get(slug);
    const title = study?.title || listItem?.title || slug;
    const category = study?.projectType || study?.category || listItem?.category || 'Design';
    const location = study?.location || listItem?.location || 'Indonesia';
    const year = study?.year || listItem?.year || '';
    const meta = [category, location, year].filter(Boolean).join(' · ');
    return `- [${title}](${BASE_URL}/werks/${slug}): ${meta}`;
  });

  const content = `# HAF WERKS

> ${info.about.description}

## Studio Overview
- **Practice**: HAF WERKS (HAFWERKS) — Explorative Architecture, Objects and Spatial Design Practice
- **Established**: 2020
- **Location**: ${info.studio.location}, ${info.studio.country}
- **Services**: ${info.services.join(', ')}
- **Team**: ${info.people.join(', ')}
- **Email**: ${info.contact.email}
- **Phone**: ${info.contact.phone}
- **Instagram**: ${info.contact.instagram}
- **Website**: ${BASE_URL}

## Core Pages
- [Home](${BASE_URL}/): Studio introduction and contact details
- [Werks (Editorial Grid)](${BASE_URL}/werks): Selected architecture, interior, and installation works
- [Werks (Directory List)](${BASE_URL}/werks/list): Filterable and sortable index of all projects
- [Explore](${BASE_URL}/explore): Spatial free-roam visual canvas
- [Information](${BASE_URL}/information): Studio profile, services, people, and contact
- [Archive](${BASE_URL}/archive): Archive (coming soon)

## Projects (${projectLines.length})
${projectLines.join('\n')}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
