import Link from '@/components/static-link'
import { ArrowRight } from 'lucide-react'
import { PartnerMarquee } from '@/components/partner-marquee'

export function HomePartners() {
  return (
    <section className="home-section home-section-paper home-partners" aria-labelledby="home-partners-title">
      <div className="page-shell">
        <div className="home-section-head">
          <div>
            <span className="home-eyebrow">Partners</span>
            <h2 id="home-partners-title">Technology and telecom brands in our network.</h2>
          </div>
          <Link href="/partners" className="home-text-link home-section-link">
            View our partners <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="home-partner-strip">
          <PartnerMarquee />
        </div>
      </div>
    </section>
  )
}
