import Image from 'next/image'
import Link from '@/components/static-link'
import { ArrowUpRight, Mail } from 'lucide-react'
import { getNavSolutions } from '@/lib/solutions'

const companyLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/partners', label: 'Partners' },
  { href: '/contact', label: 'Contact' },
]

export async function SiteFooter() {
  const solutions = await getNavSolutions()

  return (
    <footer className="site-footer">
      <div className="page-shell footer-shell">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="footer-logo" aria-label="Imagelink Solutions home">
              <Image src="/ils-logo.png" alt="" width={848} height={844} />
            </Link>
            <p>
              Payment routing, connectivity, and IT infrastructure for connected business operations
              across India.
            </p>
            <a href="mailto:Info@ilsindia.com" className="footer-mail">
              <Mail aria-hidden="true" /> Info@ilsindia.com
            </a>
          </div>

          <nav className="footer-columns" aria-label="Footer">
            <div className="footer-column">
              <h2 className="footer-heading">Company</h2>
              <ul>
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h2 className="footer-heading">Solutions</h2>
              <ul>
                {solutions.map((solution) => (
                  <li key={solution.href}>
                    <Link href={solution.href}>{solution.label}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/solutions" className="footer-all-link">
                    View all solutions <ArrowUpRight aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="footer-column">
              <h2 className="footer-heading">Get in touch</h2>
              <ul>
                <li>
                  <Link href="/contact">Contact the team</Link>
                </li>
                <li>
                  <Link href="/vendor-registration">Vendor registration</Link>
                </li>
                <li>
                  <span className="footer-static">Working across India</span>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Imagelink Solutions. All rights reserved.</small>
          <span className="footer-bottom-note">Networking · Payments · Connectivity · IT support</span>
        </div>
      </div>
    </footer>
  )
}
