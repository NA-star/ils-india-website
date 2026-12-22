import type { Metadata } from 'next'
import { AboutPage } from '@/components/about-page'
import { informationPageMetadata } from '@/components/information-page'

export async function generateMetadata(): Promise<Metadata> {
  return informationPageMetadata('about')
}

export default function Page() {
  return <AboutPage />
}
