import { CloudCog, CreditCard, Layers3, Network, ShieldCheck } from 'lucide-react'

export type AboutStoryDiagramVariant = 'identity' | 'journey'

const identityBranchIcons = [CloudCog, Network]
const journeyIcons = [Network, Layers3, ShieldCheck, CreditCard]

export function AboutStoryDiagram({
  variant,
  points,
}: {
  variant: AboutStoryDiagramVariant
  points: string[]
}) {
  if (variant === 'identity' && points.length >= 3) {
    const [hub, ...branches] = points.slice(0, 3)
    return (
      <div className="about-diagram about-diagram-identity" role="group" aria-label="Scope of ILS services">
        <div className="about-diagram-hub">
          <span className="about-diagram-icon">
            <Layers3 aria-hidden="true" />
          </span>
          <strong>{hub}</strong>
        </div>
        <span className="about-diagram-stem" aria-hidden="true" />
        <div className="about-diagram-branches">
          {branches.map((branch, index) => {
            const Icon = identityBranchIcons[index] ?? Layers3
            return (
              <div key={branch} className="about-diagram-node">
                <span className="about-diagram-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span>{branch}</span>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  if (variant === 'journey' && points.length > 0) {
    return (
      <div className="about-diagram about-diagram-journey" role="group" aria-label="Experience areas since 2000">
        <span className="about-diagram-start">Since 2000</span>
        <ol className="about-diagram-track">
          {points.map((point, index) => {
            const Icon = journeyIcons[index % journeyIcons.length]
            return (
              <li key={point}>
                <span className="about-diagram-track-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span>{point}</span>
              </li>
            )
          })}
        </ol>
      </div>
    )
  }

  return null
}
