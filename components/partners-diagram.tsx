import type { CSSProperties } from 'react'
import { Database, Network, RadioTower, Server } from 'lucide-react'

const branches = [
  { label: 'Telecom networks', icon: RadioTower },
  { label: 'Network infrastructure', icon: Network },
  { label: 'Enterprise software', icon: Database },
  { label: 'Hosting & databases', icon: Server },
]

export function PartnersDiagram() {
  return (
    <div
      className="about-diagram about-diagram-identity partners-diagram"
      role="img"
      aria-label="ILS partner ecosystem spanning telecom networks, network infrastructure, enterprise software, and hosting and databases"
    >
      <div className="about-diagram-hub">
        <span className="about-diagram-icon">
          <Network aria-hidden="true" />
        </span>
        <span>ILS partner ecosystem</span>
      </div>
      <span className="about-diagram-stem" aria-hidden="true" />
      <div className="about-diagram-branches">
        {branches.map(({ label, icon: Icon }, index) => (
          <div
            key={label}
            className="about-diagram-node"
            style={{ '--node-index': index } as CSSProperties}
          >
            <span className="about-diagram-icon">
              <Icon aria-hidden="true" />
            </span>
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}
