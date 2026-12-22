import type { CSSProperties } from 'react'
import { CloudCog, Headset, Layers3, Network, Workflow } from 'lucide-react'

const branchIcons = [Network, Layers3, Headset, CloudCog]

export function ServicesDiagram({ points }: { points: string[] }) {
  if (points.length < 4) return null
  const branches = points.slice(0, 4)

  return (
    <div
      className="about-diagram about-diagram-identity services-diagram"
      role="img"
      aria-label={`ILS service areas: ${branches.join(', ')}`}
    >
      <div className="about-diagram-hub">
        <span className="about-diagram-icon">
          <Workflow aria-hidden="true" />
        </span>
        <span>ILS service operations</span>
      </div>
      <span className="about-diagram-stem" aria-hidden="true" />
      <div className="about-diagram-branches">
        {branches.map((branch, index) => {
          const Icon = branchIcons[index] ?? Layers3
          return (
            <div
              key={branch}
              className="about-diagram-node"
              style={{ '--node-index': index } as CSSProperties}
            >
              <span className="about-diagram-icon">
                <Icon aria-hidden="true" />
              </span>
              {branch}
            </div>
          )
        })}
      </div>
    </div>
  )
}
