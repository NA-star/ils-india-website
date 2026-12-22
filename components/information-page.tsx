import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { ArrowUpRight, Mail } from 'lucide-react'
import { PartnerMarquee } from '@/components/partner-marquee'
import { SiteLayout } from '@/components/site-layout'
import { cms } from '@/lib/cms'

export async function informationPageMetadata(slug: string): Promise<Metadata> {
  const page = await cms.getEntry('pages', slug)
  if (!page || page.data.status !== 'published') return {}

  return {
    title: `${page.title} | Imagelink Solutions`,
    description: page.data.description,
  }
}

export async function InformationPage({ slug }: { slug: string }) {
  const page = await cms.getEntry('pages', slug)
  if (!page || page.data.status !== 'published') notFound()

  return (
    <SiteLayout>
      <header className="home-hero detail-hero">
        <div className="page-shell detail-hero-inner">
          <span className="home-cta-eyebrow">{page.data.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.data.description}</p>
        </div>
      </header>
      <section className="home-section home-section-white">
        <div className="page-shell">
          <article className="cms-body">
            <Content markdown={page.body} />
          </article>
          {slug === 'contact' && (
            <aside className="page-action-card" aria-label="Contact Imagelink Solutions">
              <div><h2>Prefer to email us directly?</h2><p>Send your enquiry to the ILS team and include the service or solution you would like to discuss.</p></div>
              <a className="button-primary" href="mailto:Info@ilsindia.com?subject=Enquiry%20for%20Imagelink%20Solutions"><Mail aria-hidden="true" /> Email ILS</a>
            </aside>
          )}
          {slug === 'vendor-registration' && (
            <aside className="page-action-card" aria-label="Continue vendor registration">
              <div><h2>Continue to the registration portal</h2><p>The external portal opens in a new tab. Follow its on-screen instructions to submit your vendor registration.</p></div>
              <a className="button-primary" href="https://merchant-registration.netlify.app" target="_blank" rel="noopener noreferrer">Open vendor portal <ArrowUpRight aria-hidden="true" /></a>
            </aside>
          )}
        </div>
      </section>
      {slug === 'partners' && (
        <section className="home-section home-section-paper detail-extra" aria-label="Partner network">
          <div className="page-shell">
            <PartnerMarquee />
          </div>
        </section>
      )}
    </SiteLayout>
  )
}
