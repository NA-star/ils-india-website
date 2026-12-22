'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'

type StaticLinkProps = ComponentProps<typeof Link>

export default function StaticLink(props: StaticLinkProps) {
  return <Link {...props} prefetch={false} />
}
