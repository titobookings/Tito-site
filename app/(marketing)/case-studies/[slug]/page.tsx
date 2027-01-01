import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { CTASection } from '@/components/sections/CTASection';
import { caseStudies } from '@/data/resources';

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};

  return {
    title: `${study.title} | TiTO Case Studies`,
    description: study.description,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  return (
    <>
      <PageHeader
        title={study.title}
        description={study.description}
        badge={study.industry}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Case Studies', href: '/case-studies' },
          { label: study.company },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Link href="/case-studies" className="inline-flex items-center text-sm font-medium text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to case studies
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <article className="rounded-2xl border bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8">
                <h2 className="text-2xl font-bold">Challenge</h2>
                <ul className="mt-4 space-y-3">
                  {study.challenges.map((item) => (
                    <li key={item} className="flex gap-3 text-neutral-600 dark:text-neutral-400">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="mt-8 text-2xl font-bold">Solution</h2>
                <ul className="mt-4 space-y-3">
                  {study.solutions.map((item) => (
                    <li key={item} className="flex gap-3 text-neutral-600 dark:text-neutral-400">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="mt-8 text-2xl font-bold">Results</h2>
                <ul className="mt-4 space-y-3">
                  {study.results.map((item) => (
                    <li key={item} className="flex gap-3 text-neutral-600 dark:text-neutral-400">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <aside className="space-y-6">
              <div className="grid grid-cols-1 gap-4">
                {study.stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border bg-white p-5 text-center dark:border-neutral-800 dark:bg-neutral-900">
                    <p className="text-3xl font-bold text-primary">{stat.value}</p>
                    <p className="mt-1 text-sm text-neutral-500">{stat.label}</p>
                  </div>
                ))}
              </div>
              {study.testimonial && (
                <blockquote className="rounded-2xl border-l-4 border-primary bg-primary/5 p-6">
                  <p className="italic text-neutral-700 dark:text-neutral-300">&ldquo;{study.testimonial.quote}&rdquo;</p>
                  <footer className="mt-4 text-sm font-semibold">
                    {study.testimonial.author}, {study.testimonial.role}
                  </footer>
                </blockquote>
              )}
            </aside>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
