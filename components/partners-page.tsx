import Image from 'next/image'
import Link from '@/components/static-link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { HomeCta } from '@/components/home-cta'
import { InformationPage } from '@/components/information-page'
import { PartnerMarquee } from '@/components/partner-marquee'
import { PartnersDiagram } from '@/components/partners-diagram'
import { SiteLayout } from '@/components/site-layout'
import { cms } from '@/lib/cms'
import { partnerCategories, partners } from '@/lib/partners'

export async function PartnersPage() {
  const page = await cms.getEntry('pages', 'partners')
  if (!page || page.data.status !== 'published') notFound()

  const { story, process } = page.data
  const storyItem = story?.[0]
  if (!storyItem || !process?.steps.length) return <InformationPage slug="partners" />

  return (
    <SiteLayout>
      <section className="home-hero services-hero solutions-hero partners-hero" aria-labelledby="partners-hero-title">
        <div className="page-shell home-hero-layout">
          <div className="home-hero-copy">
            <span className="home-cta-eyebrow services-hero-eyebrow">{page.data.eyebrow}</span>
            <h1 id="partners-hero-title">{page.title}</h1>
            <p>{page.data.description}</p>
            <div className="home-hero-actions">
              <Link href="/contact" className="button-primary">
                Discuss your environment <ArrowUpRight aria-hidden="true" />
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

      <section className="home-section home-section-white partners-story" aria-labelledby="partners-story-title">
        <div className="page-shell about-split">
          <div className="about-split-copy">
            <span className="home-eyebrow">{storyItem.eyebrow}</span>
            <h2 id="partners-story-title">{storyItem.heading}</h2>
            <div className="cms-body about-story-text">
              <Content markdown={storyItem.body} />
            </div>
            <PartnersDiagram />
          </div>
          <aside className="partners-scope-card" aria-label="How the ecosystem is applied">
            <span className="partners-scope-label">How the ecosystem is applied</span>
            <ul>
              <li>
                <strong>Requirement-led</strong>
                <span>Brands are considered against the client’s existing services and deployment scope.</span>
              </li>
              <li>
                <strong>Confirmed per deployment</strong>
                <span>Network arrangements and service plans are confirmed for each deployment.</span>
              </li>
              <li>
                <strong>Connected with delivery</strong>
                <span>Partner components are considered alongside terminals, systems, and support needs.</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="home-section home-section-paper partners-showcase" aria-labelledby="partners-showcase-title">
        <div className="page-shell">
          <div className="home-section-head">
            <div>
              <span className="home-eyebrow">Partner network</span>
              <h2 id="partners-showcase-title">Brands across telecom and technology</h2>
            </div>
            <p>
              Telecom operators and technology providers featured in the ILS partner network. Relevance to an
              engagement is confirmed against the client’s requirements and deployment scope.
            </p>
          </div>

          <div className="partners-groups">
            {partnerCategories.map((category) => {
              const items = partners.filter((partner) => partner.category === category.key)
              return (
                <section
                  key={category.key}
                  className="partner-group"
                  aria-labelledby={`partner-group-${category.key}`}
                >
                  <div className="partner-group-head">
                    <span className="home-eyebrow">{category.eyebrow}</span>
                    <h3 id={`partner-group-${category.key}`}>{category.title}</h3>
                    <p>{category.description}</p>
                  </div>
                  <ul className="partner-card-grid">
                    {items.map((partner) => (
                      <li key={partner.name} className={`partner-card partner-${partner.name.toLowerCase().replace(/[^a-z]/g, '')}`}>
                        <span className="partner-card-logo">
                          <Image
                            src={partner.logo}
                            alt={`${partner.name} logo`}
                            fill
                            sizes="(max-width: 640px) 45vw, 180px"
                          />
                        </span>
                        <div className="partner-card-copy">
                          <strong>{partner.name}</strong>
                          <span>{partner.description}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>

          <div className="partners-marquee-band">
            <span className="partners-marquee-label">Partner logos at a glance</span>
            <PartnerMarquee />
          </div>
        </div>
      </section>

      <section className="home-section home-section-white" aria-labelledby="partners-process-title">
        <div className="page-shell">
          <div className="services-process">
            <div className="services-process-intro">
              <span className="home-eyebrow">{process.eyebrow}</span>
              <h2 id="partners-process-title">{process.heading}</h2>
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
