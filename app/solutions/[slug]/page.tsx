import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SolutionPage } from '@/components/solution-page'
import { cms } from '@/lib/cms'

export async function generateStaticParams() {
  const entries = await cms.getEntries('solutions')
  return entries.filter((entry) => entry.data.status === 'published').map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const entry = await cms.getEntry('solutions', slug)
  if (!entry || entry.data.status !== 'published') return {}

  return {
    title: `${entry.title} | Imagelink Solutions`,
    description: entry.data.description,
  }
}

export default async function SolutionDetailRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = await cms.getEntry('solutions', slug)
  if (!entry || entry.data.status !== 'published') notFound()

  return <SolutionPage slug={slug} />
}
