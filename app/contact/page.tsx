import type { Metadata } from 'next'
import { ContactPage } from '@/components/contact-page'
import { informationPageMetadata } from '@/components/information-page'

export async function generateMetadata(): Promise<Metadata> {
  return informationPageMetadata('contact')
}

export default function ContactRoute() {
  return <ContactPage />
}
