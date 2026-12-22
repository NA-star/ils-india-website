'use client'

import Image from 'next/image'
import Link from '@/components/static-link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/partners', label: 'Partners' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="page-shell nav-inner">
        <Link href="/" aria-label="Imagelink Solutions home" className="brand-link">
          <Image src="/ils-logo.png" alt="" width={848} height={844} priority />
        </Link>

        <div className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/vendor-registration"
            aria-current={isActive('/vendor-registration') ? 'page' : undefined}
            className="vendor-link"
          >
            Vendor registration <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-nav"
          >
            <nav aria-label="Mobile navigation" className="page-shell mobile-nav-inner">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="/vendor-registration"
                aria-current={isActive('/vendor-registration') ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className="vendor-link"
              >
                Vendor registration <ArrowUpRight aria-hidden="true" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
