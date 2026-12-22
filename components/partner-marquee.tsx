import Image from 'next/image'
import { partners } from '@/lib/partners'

export function PartnerMarquee() {
  const renderPartnerSet = (isDuplicate = false) => (
    <ul
      className="partner-marquee-set"
      aria-label={isDuplicate ? undefined : 'ILS partner logos'}
      aria-hidden={isDuplicate || undefined}
    >
      {partners.map(({ name, logo }) => (
        <li className={`partner-logo-item partner-${name.toLowerCase().replace(/[^a-z]/g, '')}`} key={name}>
          <span className="partner-logo-frame">
            <Image
              className="partner-logo"
              src={logo}
              alt={isDuplicate ? '' : `${name} logo`}
              fill
              sizes="(max-width: 640px) 38vw, 150px"
            />
          </span>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="partner-marquee" role="region" aria-label="ILS technology partners">
      <div className="partner-marquee-viewport">
        <div className="partner-marquee-track" id="partner-logo-track">
          {renderPartnerSet()}
          {renderPartnerSet(true)}
        </div>
      </div>
    </div>
  )
}
