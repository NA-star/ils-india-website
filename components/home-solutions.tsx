import Link from '@/components/static-link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { getSolutionIcon } from '@/components/solution-icons'
import { cms } from '@/lib/cms'

export async function HomeSolutions() {
  const entries = await cms.getEntries('solutions')
  const solutions = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)

  if (!solutions.length) return null

  return (
    <section className="home-section home-section-paper" aria-labelledby="home-solutions-title">
      <div className="page-shell">
        <div className="home-section-head">
          <div>
            <span className="home-eyebrow">Solutions</span>
            <h2 id="home-solutions-title">Built for connected payment operations.</h2>
          </div>
          <p>
            Each solution is scoped around the participating devices, network environment, and operating
            model of your deployment.
          </p>
        </div>
        <div className="home-solution-grid">
          {solutions.map((solution) => {
            const Icon = getSolutionIcon(solution.data.icon)
            return (
              <article key={solution.slug} className="home-solution-card">
                <div className="home-solution-top">
                  <span className="home-solution-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="home-solution-tag">{solution.data.category}</span>
                </div>
                <h3>{solution.data.title}</h3>
                <p>{solution.data.summary}</p>
                <ul className="home-solution-points">
                  {solution.data.tags.slice(0, 3).map((point) => (
                    <li key={point}>
                      <Check aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="home-text-link"
                  aria-label={`Learn more about ${solution.data.title}`}
                >
                  Learn more <ArrowUpRight aria-hidden="true" />
                </Link>
              </article>
            )
          })}
        </div>
        <div className="home-section-foot">
          <span>Routing, connectivity, or sound box operations—start with the one that fits.</span>
          <Link href="/solutions" className="home-text-link">
            Explore all solutions <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
