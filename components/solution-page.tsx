import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from '@/components/static-link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { ArrowRight, ArrowUpRight, Check, Layers3, Network, ShieldCheck, Workflow } from 'lucide-react'
import { HomeCta } from '@/components/home-cta'
import { PosFlow } from '@/components/pos-flow'
import { SimIotFlow } from '@/components/sim-iot-flow'
import { SiteLayout } from '@/components/site-layout'
import { SoundboxFlow } from '@/components/soundbox-flow'
import { getSolutionIcon } from '@/components/solution-icons'
import { cms } from '@/lib/cms'

const highlightIcons = [Layers3, Network, ShieldCheck, Workflow]

const journeys: Record<string, { eyebrow: string; heading: string; intro: string }> = {
  'soundbox-flow': {
    eyebrow: 'Payment journey',
    heading: 'How a UPI payment reaches the sound box',
    intro:
      "Follow one ₹249 payment from the customer's phone, through the ILS server and MQTT, to the spoken confirmation at the counter.",
  },
  'pos-flow': {
    eyebrow: 'Transaction journey',
    heading: 'How a POS transaction reaches the payment system',
    intro:
      'Follow one ₹249 card payment from the tap at the terminal, over GPRS or IP and the ILS managed gateway, to the approval back at the counter.',
  },
  'sim-iot-flow': {
    eyebrow: 'Connectivity journey',
    heading: 'How a field device stays connected',
    intro:
      'Follow a POS terminal or cloud sound box from switching on at the counter, through its managed SIM and telecom network, to a live data session in the field.',
  },
}

export async function SolutionPage({ slug }: { slug: string }) {
  const [entry, entries] = await Promise.all([
    cms.getEntry('solutions', slug),
    cms.getEntries('solutions'),
  ])
  if (!entry || entry.data.status !== 'published') notFound()

  const { data } = entry
  const Icon = getSolutionIcon(data.icon)
  const others = entries
    .filter((item) => item.data.status === 'published' && item.slug !== slug)
    .sort((a, b) => a.data.order - b.data.order)

  return (
    <SiteLayout>
      <section className="home-hero services-hero solutions-hero solution-hero" aria-labelledby="solution-hero-title">
        <div className="page-shell home-hero-layout">
          <div className="home-hero-copy">
            <span className="home-cta-eyebrow services-hero-eyebrow">{data.eyebrow}</span>
            <h1 id="solution-hero-title">{data.title}</h1>
            <p>{data.summary}</p>
            <ul className="solution-hero-tags">
              {data.tags.map((tag) => (
                <li key={tag}>
                  <Check aria-hidden="true" />
                  {tag}
                </li>
              ))}
            </ul>
            <div className="home-hero-actions">
              <Link href="/contact" className="button-primary">
                Discuss this solution <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/solutions" className="button-secondary">
                All solutions <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="home-hero-visual solution-hero-visual">
            <Image
              src={data.heroImage}
              alt={data.heroImageAlt}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
            />
            <span className="solution-hero-badge">
              <Icon aria-hidden="true" />
              {data.category}
            </span>
          </div>
        </div>
      </section>

      {data.highlights.length > 0 && (
        <section className="home-section home-section-white" aria-labelledby="solution-highlights-title">
          <div className="page-shell">
            <div className="home-section-head">
              <div>
                <span className="home-eyebrow">At a glance</span>
                <h2 id="solution-highlights-title">What this solution covers</h2>
              </div>
              <p>{data.description}</p>
            </div>
            <div className="solution-highlight-grid">
              {data.highlights.map((highlight, index) => {
                const HighlightIcon = highlightIcons[index % highlightIcons.length]
                return (
                  <article key={highlight.title} className="solution-highlight-card">
                    <span className="solution-highlight-icon">
                      <HighlightIcon aria-hidden="true" />
                    </span>
                    <h3>{highlight.title}</h3>
                    <p>{highlight.description}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {data.animation && journeys[data.animation] && (
        <section className="home-section home-section-paper solution-journey" aria-labelledby="solution-journey-title">
          <div className="page-shell">
            <div className="home-section-head">
              <div>
                <span className="home-eyebrow">{journeys[data.animation].eyebrow}</span>
                <h2 id="solution-journey-title">{journeys[data.animation].heading}</h2>
              </div>
              <p>{journeys[data.animation].intro}</p>
            </div>
            {data.animation === 'soundbox-flow' && <SoundboxFlow />}
            {data.animation === 'pos-flow' && <PosFlow />}
            {data.animation === 'sim-iot-flow' && <SimIotFlow />}
          </div>
        </section>
      )}

      {data.steps.length > 0 && (
        <section className="home-section home-section-paper" aria-labelledby="solution-steps-title">
          <div className="page-shell">
            <div className="solution-flow-panel">
              <div className="solution-flow-intro">
                {data.stepsEyebrow && <span className="home-cta-eyebrow">{data.stepsEyebrow}</span>}
                {data.stepsHeading && <h2 id="solution-steps-title">{data.stepsHeading}</h2>}
                {data.stepsIntro && (
                  <div className="cms-body">
                    <Content markdown={data.stepsIntro} />
                  </div>
                )}
              </div>
              <div className="solution-flow-body">
                {data.flow.length > 0 && (
                  <ol className="solution-flow-diagram" aria-label={`${data.shortTitle} flow`}>
                    {data.flow.map((flowStep, index) => (
                      <li key={flowStep} style={{ '--flow-index': index } as CSSProperties}>
                        <span className="solution-flow-node">
                          <span className="solution-flow-dot" aria-hidden="true" />
                          {flowStep}
                        </span>
                        {index < data.flow.length - 1 && <span className="solution-flow-link" aria-hidden="true" />}
                      </li>
                    ))}
                  </ol>
                )}
                <ol className="solution-step-list">
                  {data.steps.map((step, index) => (
                    <li key={step.title}>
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
          </div>
        </section>
      )}

      {data.sections.length > 0 && (
        <section className="home-section home-section-white" aria-label="Solution details">
          <div className="page-shell solution-detail-list">
            {data.sections.map((section) => (
              <article key={section.heading} className="solution-detail-row">
                <div className="solution-detail-lead">
                  <span className="home-eyebrow">{section.eyebrow}</span>
                  <h2>{section.heading}</h2>
                </div>
                <div className="solution-detail-body">
                  <div className="cms-body">
                    <Content markdown={section.body} />
                  </div>
                  {section.points.length > 0 && (
                    <ul className="home-solution-points solution-detail-points">
                      {section.points.map((point) => (
                        <li key={point}>
                          <Check aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="home-section home-section-paper solution-closing" aria-labelledby="solution-closing-title">
        <div className="page-shell solution-closing-layout">
          <div className="solution-closing-copy">
            <span className="home-eyebrow">Next step</span>
            <h2 id="solution-closing-title">Talk it through with the ILS team</h2>
            <div className="cms-body">
              <Content markdown={entry.body} />
            </div>
            <Link href="/contact" className="button-primary">
              Start a conversation <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          {others.length > 0 && (
            <aside className="solution-related" aria-label="Other solutions">
              <span className="solution-related-label">Other solutions</span>
              <ul>
                {others.map((other) => {
                  const OtherIcon = getSolutionIcon(other.data.icon)
                  return (
                    <li key={other.slug}>
                      <Link href={`/solutions/${other.slug}`} className="solution-related-link">
                        <span className="solution-related-icon">
                          <OtherIcon aria-hidden="true" />
                        </span>
                        <span className="solution-related-copy">
                          <small>{other.data.category}</small>
                          <strong>{other.data.shortTitle}</strong>
                        </span>
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </aside>
          )}
        </div>
      </section>

      <HomeCta />
    </SiteLayout>
  )
}
