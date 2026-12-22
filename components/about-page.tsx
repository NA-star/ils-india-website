import Image from 'next/image'
import Link from '@/components/static-link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { ArrowRight, ArrowUpRight, Check, CloudCog, CreditCard, Layers3, Network, Users } from 'lucide-react'
import { HomeCta } from '@/components/home-cta'
import { InformationPage } from '@/components/information-page'
import { AboutStoryDiagram, type AboutStoryDiagramVariant } from '@/components/about-story-diagram'
import { SiteLayout } from '@/components/site-layout'
import { cms } from '@/lib/cms'

const focusIcons = [
  { pattern: /network|connect/i, icon: Network },
  { pattern: /payment/i, icon: CreditCard },
  { pattern: /system|application/i, icon: CloudCog },
  { pattern: /support/i, icon: Users },
]

function getFocusIcon(title: string) {
  return focusIcons.find(({ pattern }) => pattern.test(title))?.icon ?? Layers3
}

function HighlightBrand({ title }: { title: string }) {
  const brand = 'Imagelink Solutions'
  const index = title.indexOf(brand)
  if (index === -1) return <>{title}</>

  return (
    <>
      {title.slice(0, index)}
      <span>{brand}</span>
      {title.slice(index + brand.length)}
    </>
  )
}

export async function AboutPage() {
  const page = await cms.getEntry('pages', 'about')
  if (!page || page.data.status !== 'published') notFound()

  const { story, focus, process } = page.data
  if (!story?.length || !focus || !process) return <InformationPage slug="about" />

  return (
    <SiteLayout>
      <section className="home-hero about-hero" aria-labelledby="about-hero-title">
        <div className="page-shell home-hero-layout">
          <div className="home-hero-copy">
            <span className="home-cta-eyebrow about-hero-eyebrow">{page.data.eyebrow}</span>
            <h1 id="about-hero-title">
              <HighlightBrand title={page.title} />
            </h1>
            <p>{page.data.description}</p>
            <div className="home-hero-actions">
              <Link href="/solutions" className="button-primary">
                Explore our solutions <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/contact" className="button-secondary">
                Talk to our team <ArrowRight aria-hidden="true" />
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

      {story.map((item, index) => {
        const headingId = `about-story-${index}`
        const diagramVariant: AboutStoryDiagramVariant | undefined =
          index === 0 ? 'identity' : index === 1 ? 'journey' : undefined
        const diagram = diagramVariant ? (
          <AboutStoryDiagram variant={diagramVariant} points={item.points} />
        ) : null
        return (
          <section
            key={item.heading}
            className={`home-section ${index % 2 === 0 ? 'home-section-white' : 'home-section-paper'}`}
            aria-labelledby={headingId}
          >
            <div className={`page-shell about-split${index % 2 === 1 ? ' about-split-reverse' : ''}`}>
              <div className="about-split-copy">
                <span className="home-eyebrow">{item.eyebrow}</span>
                <h2 id={headingId}>{item.heading}</h2>
                <div className="cms-body about-story-text">
                  <Content markdown={item.body} />
                </div>
                {diagram ??
                  (item.points.length > 0 && (
                    <ul className="home-solution-points about-story-points">
                      {item.points.map((point) => (
                        <li key={point}>
                          <Check aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  ))}
              </div>
              {item.image && (
                <div className="home-services-media about-split-media">
                  <Image
                    src={item.image}
                    alt={item.imageAlt ?? ''}
                    fill
                    sizes="(max-width: 900px) 100vw, 45vw"
                  />
                  {item.caption && <span className="home-services-caption">{item.caption}</span>}
                </div>
              )}
            </div>
          </section>
        )
      })}

      <section className="home-section home-section-white" aria-labelledby="about-focus-title">
        <div className="page-shell">
          <div className="home-section-head">
            <div>
              <span className="home-eyebrow">{focus.eyebrow}</span>
              <h2 id="about-focus-title">{focus.heading}</h2>
            </div>
            {focus.intro && <p>{focus.intro}</p>}
          </div>
          <div className="about-focus-grid">
            {focus.areas.map((area) => {
              const Icon = getFocusIcon(area.title)
              return (
                <article key={area.title} className="home-solution-card about-focus-card">
                  <span className="home-solution-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="home-section home-section-paper" aria-labelledby="about-process-title">
        <div className="page-shell">
          <div className="about-split about-split-reverse">
            {process.image && (
              <div className="home-services-media about-split-media">
                <Image
                  src={process.image}
                  alt={process.imageAlt ?? ''}
                  fill
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
                {process.caption && <span className="home-services-caption">{process.caption}</span>}
              </div>
            )}
            <div className="about-split-copy">
              <span className="home-eyebrow">{process.eyebrow}</span>
              <h2 id="about-process-title">{process.heading}</h2>
              <div className="cms-body about-story-text">
                <Content markdown={process.intro} />
              </div>
              <ol className="about-step-list">
                {process.steps.map((step, index) => (
                  <li key={step.title} className="about-step-item">
                    <span className="about-step-num" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="home-section-foot about-explore">
            <div className="cms-body">
              <Content markdown={page.body} />
            </div>
          </div>
        </div>
      </section>

      <HomeCta />
    </SiteLayout>
  )
}
