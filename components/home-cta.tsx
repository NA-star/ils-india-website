import Link from '@/components/static-link'
import { ArrowRight, Mail } from 'lucide-react'

export function HomeCta() {
  return (
    <section className="home-cta" aria-labelledby="home-cta-title">
      <div className="page-shell home-cta-inner">
        <div>
          <span className="home-cta-eyebrow">Get started</span>
          <h2 id="home-cta-title">Have a payment, network, or IT requirement?</h2>
          <p>
            Tell us about the devices, locations, and systems involved. Our team will help shape the right
            solution around them.
          </p>
        </div>
        <div className="home-cta-actions">
          <Link href="/contact" className="button-primary">
            Talk to our team <ArrowRight aria-hidden="true" />
          </Link>
          <a href="mailto:Info@ilsindia.com" className="home-cta-mail">
            <Mail aria-hidden="true" /> Info@ilsindia.com
          </a>
        </div>
      </div>
    </section>
  )
}
