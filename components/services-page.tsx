import Image from 'next/image'
import Link from '@/components/static-link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { HomeCta } from '@/components/home-cta'
import { InformationPage } from '@/components/information-page'
import { ServicesDiagram } from '@/components/services-diagram'
import { ServicesPresenter } from '@/components/services-presenter'
import { SiteLayout } from '@/components/site-layout'
import { cms } from '@/lib/cms'

export async function ServicesPage() {
  const page = await cms.getEntry('pages', 'services')
  if (!page || page.data.status !== 'published') notFound()

  const { story, focus, process } = page.data
  if (!focus?.areas.length || !process?.steps.length) return <InformationPage slug="services" />

  return (
    <SiteLayout>
      <section className="home-hero services-hero" aria-labelledby="services-hero-title">
        <div className="page-shell home-hero-layout">
          <div className="home-hero-copy">
            <span className="home-cta-eyebrow services-hero-eyebrow">{page.data.eyebrow}</span>
            <h1 id="services-hero-title">{page.title}</h1>
            <p>{page.data.description}</p>
            <div className="home-hero-actions">
              <Link href="/contact" className="button-primary">
                Discuss a requirement <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/solutions" className="button-secondary">
                Explore our solutions <ArrowRight aria-hidden="true" />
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

      {story?.map((item) => (
        <section key={item.heading} className="home-section home-section-white services-story" aria-labelledby="services-story-title">
          <div className="page-shell about-split">
            <div className="about-split-copy">
              <span className="home-eyebrow">{item.eyebrow}</span>
              <h2 id="services-story-title">{item.heading}</h2>
              <div className="cms-body about-story-text">
                <Content markdown={item.body} />
              </div>
              <ServicesDiagram points={item.points} />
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
      ))}

      <section className="home-section home-section-paper" aria-labelledby="services-focus-title">
        <div className="page-shell">
          <div className="home-section-head">
            <div>
              <span className="home-eyebrow">{focus.eyebrow}</span>
              <h2 id="services-focus-title">{focus.heading}</h2>
            </div>
            {focus.intro && <p>{focus.intro}</p>}
          </div>
          <ServicesPresenter areas={focus.areas.map(({ title, description, points }) => ({ title, description, points }))} />
        </div>
      </section>

      <section className="home-section home-section-white" aria-labelledby="services-process-title">
        <div className="page-shell">
          <div className="services-process">
            <div className="services-process-intro">
              <span className="home-eyebrow">{process.eyebrow}</span>
              <h2 id="services-process-title">{process.heading}</h2>
              <div className="cms-body">
                <Content markdown={process.intro} />
              </div>
            </div>
            <ol className="about-step-list services-step-list">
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
          {page.body && (
            <div className="home-section-foot about-explore">
              <div className="cms-body">
                <Content markdown={page.body} />
              </div>
            </div>
          )}
        </div>
      </section>

      <HomeCta />
    </SiteLayout>
  )
}
