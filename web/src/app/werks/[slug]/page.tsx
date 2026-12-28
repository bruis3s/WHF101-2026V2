import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCaseStudy, getCaseStudySlugs } from '@/lib/data';
import { SpecList } from '@/components/case-study/SpecList';
import { GalleryRow } from '@/components/case-study/GalleryRow';
import { CaseStudyLightbox } from '@/components/case-study/CaseStudyLightbox';
import { DraggableModularCircle } from '@/components/case-study/DraggableModularCircle';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = getCaseStudySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return {
      title: 'Project Not Found',
    };
  }

  const title = study.title;
  const description =
    study.subtitle ||
    `${study.title} (${study.projectType || study.category || 'Architecture & Object'}) — HAFWERKS`;
  const canonicalUrl = `https://hafwerks.com/werks/${study.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'article',
      images: study.coverImageUrl ? [{ url: study.coverImageUrl }] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const rows = study.layoutRows || [];

  // Flatten all valid images in sequential order for lightbox (excluding interactive islands)
  const allImages = rows.flatMap((row) =>
    row.rowType === 'interactive-modular' || row.id === 'row-interactive-modular'
      ? []
      : (row.columns || [])
          .filter((col) => Boolean(col.image || col.video))
          .map((col) => ({
            src: (col.video || col.image) as string,
            hoverSrc: col.hoverImage,
            alt: col.caption || `${study.title} photo`,
            caption: col.caption,
            aspectRatio: col.aspectRatio,
          }))
  );

  // Precompute row start indices using pure functional mapping
  const rowCounts = rows.map((r) =>
    r.rowType === 'interactive-modular' || r.id === 'row-interactive-modular'
      ? 0
      : (r.columns || []).filter((c) => Boolean(c.image || c.video)).length
  );
  const rowStartIndices = rowCounts.map((_, i) =>
    rowCounts.slice(0, i).reduce((sum, count) => sum + count, 0)
  );

  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: study.title,
        description:
          study.subtitle ||
          `${study.title} — ${study.projectType || study.category || 'Architecture & Spatial Design'} by HAFWERKS`,
        url: `https://hafwerks.com/werks/${study.slug}`,
        image: study.coverImageUrl || allImages[0]?.src,
        dateCreated: study.year,
        genre: study.projectType || study.category,
        locationCreated: study.location
          ? { '@type': 'Place', name: study.location }
          : undefined,
        creator: {
          '@type': 'Organization',
          name: 'HAFWERKS',
          url: 'https://hafwerks.com',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://hafwerks.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Werks',
            item: 'https://hafwerks.com/werks',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: study.title,
            item: `https://hafwerks.com/werks/${study.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main className={`caseStudyPage page-${slug}`} data-page="case-study" data-slug={slug}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <h1 className="visuallyHidden">{study.title} — HAFWERKS</h1>

      <SpecList
        specs={study.specs}
        title={study.title}
        projectType={study.projectType || study.category}
        location={study.location}
        status={study.status}
      />

      <CaseStudyLightbox images={allImages}>
        <div className="gallery" id="galleryContainer">
          {rows.map((row, idx) => {
            if (row.rowType === 'interactive-modular' || row.id === 'row-interactive-modular') {
              return (
                <DraggableModularCircle
                  key={row.id || idx}
                  headline={row.title}
                />
              );
            }

            return (
              <GalleryRow
                key={row.id || idx}
                row={row}
                projectTitle={study.title}
                isHero={idx === 0}
                startIndex={rowStartIndices[idx]}
              />
            );
          })}
        </div>
      </CaseStudyLightbox>
    </main>
  );
}


