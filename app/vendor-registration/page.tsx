import type { Metadata } from 'next'
import { informationPageMetadata } from '@/components/information-page'
import { VendorRegistrationPage } from '@/components/vendor-registration-page'

export async function generateMetadata(): Promise<Metadata> {
  return informationPageMetadata('vendor-registration')
}

export default function VendorRegistrationRoute() {
  return <VendorRegistrationPage />
}
