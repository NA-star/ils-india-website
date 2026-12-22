import Image from 'next/image'
import Link from '@/components/static-link'
import { ArrowRight, CloudCog, Headset, Layers3, Network, Workflow } from 'lucide-react'

const services = [
  {
    icon: Network,
    title: 'Network management',
    description: 'Assess requirements, coordinate network components, and support ongoing network operations.',
  },
  {
    icon: Layers3,
    title: 'System and application management',
    description: 'Coordination and integration work that keeps systems and applications working together.',
  },
  {
    icon: Headset,
    title: 'Help desk and technical support',
    description: 'A dependable point of assistance for operational technology issues, shaped to your environment.',
  },
  {
    icon: CloudCog,
    title: 'Cloud services',
    description: 'Connect cloud platforms with your wider IT environment so they fit operational needs.',
  },
  {
    icon: Workflow,
    title: 'End-to-end IT solutions',
    description: 'Networking, connectivity, transaction routing, and support brought into one coordinated scope.',
  },
]

export function HomeServices() {
  return (
    <section className="home-section home-section-white" aria-labelledby="home-services-title">
      <div className="page-shell">
        <div className="home-section-head">
          <div>
            <span className="home-eyebrow">Services</span>
            <h2 id="home-services-title">IT and network services, end to end.</h2>
          </div>
          <p>
            The specific scope is shaped around your existing infrastructure, operating requirements, and
            support needs.
          </p>
        </div>
        <div className="home-services-layout">
          <div className="home-services-media">
            <Image
              src="/network-operations.png"
              alt="Network engineer checking a switch and cabling inside a server rack"
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
            />
            <span className="home-services-caption">Keeping business technology running, day to day</span>
          </div>
          <div className="home-services-body">
            <ul className="home-service-list">
              {services.map(({ icon: Icon, title, description }) => (
                <li key={title} className="home-service-item">
                  <span className="home-service-icon"><Icon aria-hidden="true" /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/services" className="home-text-link">
              Explore all services <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
