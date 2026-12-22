import type { Metadata } from 'next'
import { PartnersPage } from '@/components/partners-page'
import { informationPageMetadata } from '@/components/information-page'

export async function generateMetadata(): Promise<Metadata> {
  return informationPageMetadata('partners')
}

export default function PartnersRoute() {
  return <PartnersPage />
}
