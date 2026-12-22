import Image from 'next/image'
import Link from '@/components/static-link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { HomeCta } from '@/components/home-cta'
import { SiteLayout } from '@/components/site-layout'
import { getSolutionIcon } from '@/components/solution-icons'
import { cms } from '@/lib/cms'

export async function SolutionsPage() {
  const [page, entries] = await Promise.all([
    cms.getEntry('pages', 'solutions'),
    cms.getEntries('solutions'),
  ])
  if (!page || page.data.status !== 'published') notFound()

  const solutions = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
  const intro = page.data.story?.[0]

  return (
    <SiteLayout>
      <section className="home-hero services-hero solutions-hero" aria-labelledby="solutions-hero-title">
        <div className="page-shell home-hero-layout">
          <div className="home-hero-copy">
            <span className="home-cta-eyebrow services-hero-eyebrow">{page.data.eyebrow}</span>
            <h1 id="solutions-hero-title">{page.title}</h1>
            <p>{page.data.description}</p>
            <div className="home-hero-actions">
              <Link href="/contact" className="button-primary">
                Discuss a requirement <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="#solution-list" className="button-secondary">
                Explore the solutions <ArrowDown aria-hidden="true" />
              </Link>
            </div>
          </div>
          {page.data.heroImage && (
            <div className="home-hero-visual">
              <Image
                src={page.data.heroImage}
                alt={page.data.heroImageAlt ?? ''}
                fill
                priority
                sizes="(max-width: 760px) 100vw, 48vw"
              />
            </div>
          )}
        </div>
      </section>

      {intro && (
        <section className="home-section home-section-white solutions-intro" aria-labelledby="solutions-intro-title">
          <div className="page-shell solutions-intro-layout">
            <div>
              <span className="home-eyebrow">{intro.eyebrow}</span>
              <h2 id="solutions-intro-title">{intro.heading}</h2>
              <div className="cms-body">
                <Content markdown={intro.body} />
              </div>
            </div>
            <ol className="solutions-index">
              {solutions.map((solution) => {
                const Icon = getSolutionIcon(solution.data.icon)
                return (
                  <li key={solution.slug}>
                    <Link href={`/solutions/${solution.slug}`} className="solutions-index-link">
                      <span className="solutions-index-icon">
                        <Icon aria-hidden="true" />
                      </span>
                      <span className="solutions-index-copy">
                        <small>{solution.data.category}</small>
                        <strong>{solution.data.shortTitle}</strong>
                      </span>
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      )}

      <div id="solution-list">
        {solutions.map((solution, index) => {
          const { data } = solution
          const Icon = getSolutionIcon(data.icon)
          const tone = index % 2 === 0 ? 'home-section-paper' : 'home-section-white'
          return (
            <section
              key={solution.slug}
              className={`home-section ${tone} solutions-feature`}
              aria-labelledby={`solution-${solution.slug}`}
            >
              <div className={`page-shell solutions-feature-layout${index % 2 === 1 ? ' solutions-feature-reverse' : ''}`}>
                <div className="solutions-feature-media">
                  <Image
                    src={data.heroImage}
                    alt={data.heroImageAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 46vw"
                  />
                  <span className="solutions-feature-badge">
                    <Icon aria-hidden="true" />
                    {data.category}
                  </span>
                </div>
                <div className="solutions-feature-copy">
                  <span className="home-eyebrow">{data.eyebrow}</span>
                  <h2 id={`solution-${solution.slug}`}>{data.title}</h2>
                  <p>{data.summary}</p>
                  <ul className="home-solution-points solutions-feature-points">
                    {data.highlights.slice(0, 3).map((highlight) => (
                      <li key={highlight.title}>
                        <Check aria-hidden="true" />
                        {highlight.title}
                      </li>
                    ))}
                  </ul>
                  <div className="solutions-feature-actions">
                    <Link href={`/solutions/${solution.slug}`} className="button-primary">
                      Explore this solution <ArrowRight aria-hidden="true" />
                    </Link>
                    <Link href="/contact" className="solutions-feature-link">
                      Talk to our team <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )
        })}
      </div>

      <HomeCta />
    </SiteLayout>
  )
}
