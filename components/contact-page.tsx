import Image from 'next/image'
import Link from '@/components/static-link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { ArrowRight, ArrowUpRight, Handshake, Mail, MapPin } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { SiteLayout } from '@/components/site-layout'
import { cms } from '@/lib/cms'

export async function ContactPage() {
  const page = await cms.getEntry('pages', 'contact')
  if (!page || page.data.status !== 'published') notFound()

  return (
    <SiteLayout>
      <section className="home-hero services-hero contact-hero" aria-labelledby="contact-hero-title">
        <div className="page-shell home-hero-layout">
          <div className="home-hero-copy">
            <span className="home-cta-eyebrow services-hero-eyebrow">{page.data.eyebrow}</span>
            <h1 id="contact-hero-title">{page.title}</h1>
            <p>{page.data.description}</p>
            <div className="home-hero-actions">
              <a href="mailto:Info@ilsindia.com" className="button-primary">
                Email Info@ilsindia.com <ArrowUpRight aria-hidden="true" />
              </a>
              <Link href="/vendor-registration" className="button-secondary">
                Vendor registration <ArrowRight aria-hidden="true" />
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

      <section className="home-section home-section-white contact-main" aria-label="Contact guidance and enquiry form">
        <div className="page-shell contact-main-layout">
          <div className="contact-guide">
            <div className="cms-body contact-guide-body">
              <Content markdown={page.body} />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="home-section home-section-paper contact-channels-section" aria-label="Contact channels">
        <div className="page-shell contact-channels">
          <article className="contact-channel-card">
            <span className="contact-channel-icon">
              <Mail aria-hidden="true" />
            </span>
            <h3>Email the team</h3>
            <p>Write to Info@ilsindia.com and the team can direct your enquiry to the appropriate area.</p>
            <a href="mailto:Info@ilsindia.com" className="home-text-link">
              Info@ilsindia.com <ArrowUpRight aria-hidden="true" />
            </a>
          </article>
          <article className="contact-channel-card">
            <span className="contact-channel-icon">
              <MapPin aria-hidden="true" />
            </span>
            <h3>Working across India</h3>
            <p>ILS supports payment, connectivity, networking, and IT requirements across locations and deployments.</p>
          </article>
          <article className="contact-channel-card">
            <span className="contact-channel-icon">
              <Handshake aria-hidden="true" />
            </span>
            <h3>Vendor onboarding</h3>
            <p>Suppliers and vendors can submit their details through the dedicated registration portal.</p>
            <Link href="/vendor-registration" className="home-text-link">
              Vendor registration <ArrowUpRight aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>
    </SiteLayout>
  )
}
