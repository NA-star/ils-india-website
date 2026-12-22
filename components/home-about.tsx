import Link from '@/components/static-link'
import { ArrowRight, CloudCog, CreditCard, Network, Users } from 'lucide-react'

const focusAreas = [
  {
    icon: Network,
    title: 'Networking & connectivity',
    description: 'Infrastructure that keeps business locations, devices, and systems connected reliably.',
  },
  {
    icon: CreditCard,
    title: 'Payment technology',
    description: 'Secure transaction routing and support for multi-brand POS terminals and UPI services.',
  },
  {
    icon: CloudCog,
    title: 'Systems & applications',
    description: 'Integration and management of the systems that support core business operations.',
  },
  {
    icon: Users,
    title: 'Technology support',
    description: 'Help desk, technical support, and end-to-end IT services aligned to your environment.',
  },
]

export function HomeAbout() {
  return (
    <section className="home-section home-section-white" aria-labelledby="home-about-title">
      <div className="page-shell home-about-layout">
        <div className="home-about-copy">
          <span className="home-eyebrow">Who we are</span>
          <h2 id="home-about-title">A technology partner for the systems your business runs on.</h2>
          <p>
            Imagelink Solutions (ILS) is a total solution provider in IT-enabled services and networking.
            Promoted by professionals with IT industry experience, we have been shaping practical technology
            around real business operations since 2000.
          </p>
          <p>
            Our work brings together networking, system integration, secure financial transaction routing,
            and support for POS and UPI services—built to be cost-effective and easy to maintain.
          </p>
          <Link href="/about" className="home-text-link">
            More about ILS <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="home-focus-panel">
          <span className="home-focus-label">What we focus on</span>
          <ul>
            {focusAreas.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <span className="home-focus-icon"><Icon aria-hidden="true" /></span>
                <div>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
