import { CreditCard, Layers3, Radio, Speaker } from 'lucide-react'

const solutionIcons = {
  pos: CreditCard,
  sim: Radio,
  'sound-box': Speaker,
}

export function getSolutionIcon(icon: string) {
  return solutionIcons[icon as keyof typeof solutionIcons] ?? Layers3
}
