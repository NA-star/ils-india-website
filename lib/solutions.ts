import { cms } from '@/lib/cms'

export type NavSolution = {
  href: string
  label: string
  description: string
  icon: string
}

const fallbackSolutions: NavSolution[] = [
  {
    href: '/solutions/nac',
    label: 'NAC for POS transactions',
    description: 'Managed transaction routing for multi-brand POS terminals over GPRS and IP.',
    icon: 'pos',
  },
  {
    href: '/solutions/sim-iot',
    label: 'SIM and IoT connectivity',
    description: 'Machine-to-machine connectivity for POS terminals and cloud sound boxes.',
    icon: 'sim',
  },
  {
    href: '/solutions/sound-box',
    label: 'Cloud sound box management',
    description: 'UPI confirmations over MQTT with centralised control of connected devices.',
    icon: 'sound-box',
  },
]

export async function getNavSolutions(): Promise<NavSolution[]> {
  try {
    const entries = await cms.getEntries('solutions')
    const published = entries
      .filter((entry) => entry.data.status === 'published')
      .sort((a, b) => a.data.order - b.data.order)

    if (!published.length) return fallbackSolutions

    return published.map((entry) => ({
      href: `/solutions/${entry.slug}`,
      label: entry.data.shortTitle,
      description: entry.data.navDescription,
      icon: entry.data.icon,
    }))
  } catch {
    return fallbackSolutions
  }
}
