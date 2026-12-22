import Image from 'next/image'
import Link from '@/components/static-link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { ArrowRight, ArrowUpRight, Building2, ClipboardList, Contact, ExternalLink, ShieldCheck } from 'lucide-react'
import { HomeCta } from '@/components/home-cta'
import { InformationPage } from '@/components/information-page'
import { SiteLayout } from '@/components/site-layout'
import { cms } from '@/lib/cms'

const prepIcons = [
  { pattern: /organization/i, icon: Building2 },
  { pattern: /contact/i, icon: Contact },
  { pattern: /guid|portal|submission/i, icon: ClipboardList },
]

function getPrepIcon(title: string) {
  return prepIcons.find(({ pattern }) => pattern.test(title))?.icon ?? ClipboardList
}

const vendorPortalUrl = 'https://merchant-registration.netlify.app'

export async function VendorRegistrationPage() {
  const page = await cms.getEntry('pages', 'vendor-registration')
  if (!page || page.data.status !== 'published') notFound()

  const { story, focus, process } = page.data
  const storyItem = story?.[0]
  if (!storyItem || !focus?.areas.length || !process?.steps.length) {
    return <InformationPage slug="vendor-registration" />
  }

  return (
    <SiteLayout>
      <section className="home-hero services-hero vendor-hero" aria-labelledby="vendor-hero-title">
        <div className="page-shell home-hero-layout">
          <div className="home-hero-copy">
            <span className="home-cta-eyebrow services-hero-eyebrow">{page.data.eyebrow}</span>
            <h1 id="vendor-hero-title">{page.title}</h1>
            <p>{page.data.description}</p>
            <div className="home-hero-actions">
              <a
                href={vendorPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
              >
                Open vendor portal <ArrowUpRight aria-hidden="true" />
              </a>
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

      <section className="home-section home-section-white vendor-story" aria-labelledby="vendor-story-title">
        <div className="page-shell about-split">
          <div className="about-split-copy">
            <span className="home-eyebrow">{storyItem.eyebrow}</span>
            <h2 id="vendor-story-title">{storyItem.heading}</h2>
            <div className="cms-body about-story-text">
              <Content markdown={storyItem.body} />
            </div>
          </div>

          <aside className="vendor-portal-card" aria-label="Vendor registration portal">
            <span className="vendor-portal-icon">
              <ShieldCheck aria-hidden="true" />
            </span>
            <span className="vendor-portal-label">Registration portal</span>
            <h3>Continue to the vendor portal</h3>
            <p>
              The external portal opens in a new tab. Follow its on-screen instructions to submit
              your vendor registration.
            </p>
            <a
              className="button-primary"
              href={vendorPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open vendor portal <ArrowUpRight aria-hidden="true" />
            </a>
            <span className="vendor-portal-note">
              <ExternalLink aria-hidden="true" /> merchant-registration.netlify.app
            </span>
          </aside>
        </div>
      </section>

      <section className="home-section home-section-paper" aria-labelledby="vendor-prep-title">
        <div className="page-shell">
          <div className="home-section-head">
            <div>
              <span className="home-eyebrow">{focus.eyebrow}</span>
              <h2 id="vendor-prep-title">{focus.heading}</h2>
            </div>
            {focus.intro && <p>{focus.intro}</p>}
          </div>
          <div className="vendor-prep-grid">
            {focus.areas.map((area) => {
              const Icon = getPrepIcon(area.title)
              return (
                <article key={area.title} className="home-solution-card">
                  <span className="home-solution-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  {area.points.length > 0 && (
                    <ul className="home-solution-points">
                      {area.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="home-section home-section-white" aria-labelledby="vendor-process-title">
        <div className="page-shell">
          <div className="services-process">
            <div className="services-process-intro">
              <span className="home-eyebrow">{process.eyebrow}</span>
              <h2 id="vendor-process-title">{process.heading}</h2>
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
