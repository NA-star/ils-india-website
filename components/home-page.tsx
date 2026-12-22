import Image from 'next/image'
import Link from '@/components/static-link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { HomeAbout } from '@/components/home-about'
import { HomeCta } from '@/components/home-cta'
import { HomePartners } from '@/components/home-partners'
import { HomeServices } from '@/components/home-services'
import { HomeSolutions } from '@/components/home-solutions'

export function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="page-shell home-hero-layout">
          <div className="home-hero-copy">
            <h1 id="home-hero-title" className="font-sans">Payments that keep <span>business moving.</span></h1>
            <p>Secure payment networks, dependable connectivity, and practical IT services—built around the needs of your business.</p>
            <div className="home-hero-actions">
              <Link href="/solutions" className="button-primary">Explore our solutions <ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/contact" className="button-secondary">Talk to our team <ArrowRight aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="home-hero-visual">
            <Image
              src="/payment-network-hero.png"
              alt="Contactless payment terminal ready for a secure customer transaction"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>
      <HomeAbout />
      <HomeSolutions />
      <HomeServices />
      <HomePartners />
      <HomeCta />
    </>
  )
}
