import type { Metadata } from 'next'
import { informationPageMetadata } from '@/components/information-page'
import { ServicesPage } from '@/components/services-page'

export async function generateMetadata(): Promise<Metadata> {
  return informationPageMetadata('services')
}

export default function ServicesRoute() {
  return <ServicesPage />
}
