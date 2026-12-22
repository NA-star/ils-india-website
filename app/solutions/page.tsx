import type { Metadata } from 'next'
import { SolutionsPage } from '@/components/solutions-page'
import { informationPageMetadata } from '@/components/information-page'

export async function generateMetadata(): Promise<Metadata> {
  return informationPageMetadata('solutions')
}

export default function SolutionsRoute() {
  return <SolutionsPage />
}
